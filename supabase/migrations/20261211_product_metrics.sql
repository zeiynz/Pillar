create table if not exists public.product_metrics (
  slug text primary key,
  views bigint not null default 0 check (views >= 0),
  clicks bigint not null default 0 check (clicks >= 0),
  updated_at timestamptz not null default now()
);

alter table public.product_metrics enable row level security;

revoke all on table public.product_metrics from anon, authenticated;
grant select, insert, update on table public.product_metrics to service_role;

create or replace function public.increment_product_metric(
  p_slug text,
  p_event text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_event not in ('view', 'click') then
    raise exception 'Unsupported product metric event';
  end if;

  insert into public.product_metrics (slug, views, clicks)
  values (
    p_slug,
    case when p_event = 'view' then 1 else 0 end,
    case when p_event = 'click' then 1 else 0 end
  )
  on conflict (slug) do update
  set
    views = public.product_metrics.views + excluded.views,
    clicks = public.product_metrics.clicks + excluded.clicks,
    updated_at = now();
end;
$$;

revoke all on function public.increment_product_metric(text, text)
  from public, anon, authenticated;
grant execute on function public.increment_product_metric(text, text)
  to service_role;
