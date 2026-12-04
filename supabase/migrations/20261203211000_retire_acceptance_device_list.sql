begin;

drop function public.list_club_devices(text);

notify pgrst, 'reload schema';
commit;
