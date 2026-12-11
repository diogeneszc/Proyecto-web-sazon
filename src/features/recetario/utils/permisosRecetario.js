import { normalizarTexto } from '@/features/recetario/utils/stringNormalizer'

const ROLES_ADMINISTRADOR = new Set([
  'admin',
  'administrador',
  'administrator',
  'role_admin',
  'superadmin',
])

/**
 * Determina si el usuario autenticado posee rol de administrador.
 * Soporta distintas estructuras de rol provenientes del backend o del login demo.
 *
 * @param {Record<string, unknown> | null | undefined} user
 * @returns {boolean}
 */
export function esAdministrador(user) {
  if (!user || typeof user !== 'object') return false
  if (user.isAdmin === true || user.esAdmin === true) return true

  const roles = [
    user.role,
    user.rol,
    user.tipoUsuario,
    user.perfil,
    ...(Array.isArray(user.roles) ? user.roles : []),
  ]

  return roles.some((rol) => {
    const valor =
      typeof rol === 'object' && rol !== null
        ? (rol.nombre ?? rol.name ?? rol.codigo ?? rol.authority ?? '')
        : rol
    return ROLES_ADMINISTRADOR.has(normalizarTexto(valor ?? ''))
  })
}
