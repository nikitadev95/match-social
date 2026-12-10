import { useEffect, useState } from 'react'
import { CASOS, PERFILES } from '../data'
import { supabase } from '../lib/supabase'

const NORMALIZAR = {
  'Contabilidad/Gestión': 'Contabilidad',
  'Arquitectura/Habitabilidad': 'Arquitectura',
  'Comunicaciones/Digital': 'Comunicaciones',
  'Social/Comunitario': 'Social',
  'Derecho/Legal': 'Jurídico',
  Kinesiología: 'Salud',
  Psicología: 'Salud',
  'Trabajo Social': 'Social',
}

function normalizarCategoria(valor) {
  const limpio = (valor ?? '').trim()
  return NORMALIZAR[limpio] ?? limpio ?? 'Social'
}

function diasHasta(fecha) {
  if (!fecha) return 30
  const fin = new Date(`${fecha}T12:00:00`).getTime()
  if (Number.isNaN(fin)) return 30
  return Math.max(0, Math.ceil((fin - Date.now()) / 86400000))
}

export function mapaPerfil(fila) {
  return {
    id: fila.id,
    authId: fila.auth_id,
    modo: fila.modo,
    nombre: fila.nombre_completo ?? 'Colaborador',
    avatarUrl: fila.avatar_url ?? null,
    categoria: normalizarCategoria(fila.categoria_brinda ?? fila.areas_interes?.[0]),
    comuna: fila.comuna ?? 'Chile',
    region: fila.region ?? '',
    horas: fila.horas_mensuales ?? 6,
    bio: fila.bio ?? 'Perfil disponible para apoyar a organizaciones comunitarias',
    experiencia: fila.experiencia ?? null,
    areas: Array.isArray(fila.areas_interes) ? fila.areas_interes : [],
    estrellas: Number(fila.estrellas_promedio ?? 0),
    certificados: Number(fila.certificados ?? 0),
  }
}

export function mapaCaso(fila) {
  return {
    id: fila.id,
    titulo: fila.titulo ?? 'Solicitud de apoyo',
    org: fila.org_nombre ?? 'Organización comunitaria',
    comuna: fila.org_comuna ?? fila.ubicacion ?? 'Chile',
    region: fila.org_region ?? '',
    categoria: normalizarCategoria(fila.categoria),
    dias: diasHasta(fila.fecha_limite),
    apoyoReciente: Boolean(fila.apoyo_reciente),
    descripcion: fila.descripcion ?? '',
    mediaUrl: fila.media_url ?? null,
  }
}

const METRICAS_INICIALES = { horas: 0, organizaciones: 0, colaboradores: 0 }

export function useExplorar(mode) {
  const porDefecto = mode === 'apoyo' ? PERFILES : mode === 'colaborador' ? CASOS : []
  const [estado, setEstado] = useState(() => ({
    items: supabase ? [] : porDefecto,
    metricas: METRICAS_INICIALES,
    cargando: Boolean(supabase),
    origen: supabase ? 'supabase' : 'demo',
    error: null,
  }))

  useEffect(() => {
    if (!supabase) return undefined
    let cancelado = false
    const locales = mode === 'apoyo' ? PERFILES : mode === 'colaborador' ? CASOS : []

    async function cargar() {
      try {
        if (mode === 'apoyo') {
          const { data, error } = await supabase
            .from('profiles')
            .select(
              'id, nombre_completo, nombre, apellido, avatar_url, categoria_brinda, bio, comuna, region, areas_interes, experiencia, horas_mensuales, estrellas_promedio, certificados',
            )
            .eq('modo', 'colaborador')
            .order('created_at', { ascending: false })
          if (error) throw error
          if (!cancelado) {
            setEstado({
              items: (data ?? []).map(mapaPerfil).sort((a, b) => (a.id < b.id ? -1 : 1)),
              metricas: METRICAS_INICIALES,
              cargando: false,
              origen: 'supabase',
              error: null,
            })
          }
        } else if (mode === 'colaborador') {
          const { data, error } = await supabase
            .from('casos_con_equidad')
            .select('*')
            .eq('estado', 'abierto')
            .order('created_at', { ascending: false })
          if (error) throw error
          if (!cancelado) {
            setEstado({
              items: (data ?? []).map(mapaCaso).sort((a, b) => (a.id < b.id ? -1 : 1)),
              metricas: METRICAS_INICIALES,
              cargando: false,
              origen: 'supabase',
              error: null,
            })
          }
        } else {
          const [pros, casos, matches] = await Promise.all([
            supabase.from('profiles').select('horas_mensuales').eq('modo', 'colaborador'),
            supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('modo', 'busco_apoyo'),
            supabase.from('matches').select('id', { count: 'exact', head: true }),
          ])
          if (!cancelado) {
            const horas = (pros.data ?? []).reduce((t, p) => t + (p.horas_mensuales ?? 0), 0)
            setEstado((prev) => ({
              ...prev,
              metricas: {
                horas,
                organizaciones: matches.count ?? 0,
                colaboradores: pros.data?.length ?? 0,
              },
            }))
          }
        }
      } catch (error) {
        if (!cancelado) {
          setEstado({
            items: locales,
            metricas: METRICAS_INICIALES,
            cargando: false,
            origen: 'demo',
            error: error?.message ?? 'No se pudo conectar con Supabase',
          })
        }
      }
    }

    cargar()
    return () => {
      cancelado = true
    }
  }, [mode])

  if (!supabase) {
    return { items: porDefecto, metricas: METRICAS_INICIALES, cargando: false, origen: 'demo', error: null }
  }
  return estado
}
