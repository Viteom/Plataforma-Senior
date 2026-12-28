-- La pausa del perfil detiene las invitaciones nuevas (diseño 03, etapa 5; 28 dic 2026).
--
-- Antes: pausar ocultaba el perfil en Explorar y en pedir_conexion(), pero una propuesta del
-- equipo hecha antes de la pausa todavía podía pasar a «enviada_talento» y llegarle a la persona.
-- Ahora la misma regla que exige una organización verificada (regla 9) también exige que el
-- perfil no esté en pausa en el momento de enviar.
--
-- Lo que no cambia: las conexiones que ya le llegaron o que están en proceso siguen igual, y nada
-- del historial se borra. Volver a publicar el perfil habilita de nuevo las invitaciones.

create or replace function public.regla_empresa_verificada() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.actualizado_en := now();
  if new.estado::text = 'enviada_talento'
     and (tg_op = 'INSERT' or old.estado::text <> 'enviada_talento') then
    if not exists (
      select 1 from public.companies c
      where c.id = new.company_id and c.verificada_en is not null and c.estado = 'activa'
    ) then
      raise exception 'empresa sin verificar o pausada: no puede llegar al talento' using errcode = '42501';
    end if;
    if exists (
      select 1 from public.talent_profiles p
      where p.id = new.talent_id and p.estado = 'pausado'
    ) then
      raise exception 'perfil en pausa: no recibe invitaciones nuevas' using errcode = '42501';
    end if;
  end if;
  return new;
end
$$;

-- Igual que en 20261025000001: la función solo corre como trigger, no por /rest/v1/rpc.
revoke execute on function public.regla_empresa_verificada() from public, anon, authenticated;
