-- Run once in the Neon SQL editor before the partner form goes live.

create table if not exists partner_requests (
  id                bigint generated always as identity primary key,
  created_at        timestamptz not null default now(),
  organisation_type text not null,
  organisation      text not null,
  name              text not null,
  role              text not null,
  email             text not null,
  phone             text not null,
  location          text not null,
  message           text not null default '',
  -- When the person agreed to be contacted (a record of consent under NDPA 2023)
  consented_at      timestamptz not null
);
