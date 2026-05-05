import { jwtDecode } from 'jwt-decode'
import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const url = request.nextUrl.clone()
  // while (typeof window === 'undefined') {
  // }
  // Assuming you have a function to verify the user's role
  const userRole = getUserRole(request)
  // Check if there is a redirect loop prevention cookie
  const hasRedirectedCookie = request.cookies.get('hasRedirected')
  const hasRedirected = hasRedirectedCookie
    ? hasRedirectedCookie.value === 'true'
    : false

  const loginUrl = new URL('/login', request.url)
  const forbiddenUrl = new URL('/forbidden', request.url)
  // Define routes that require codeGenerator access
  const dataEntryRoutes = ['/code', '/my-profile']
  // Define routes that require teacherAss access
  const teacherAssistantRoutes = [
    '/',
    '/marks',
    '/notifications',
    '/students',
    '/subjects',
    '/my-profile',
    '/user-profile',
    '/dashboard-users',
  ]
  // Define routes that require teacher access
  const teacherRoutes = [
    ...dataEntryRoutes,
    ...teacherAssistantRoutes,
    '/calculator',
    '/settings',
  ]
  // Define routes that require super-admin access
  const superRoutes = [...teacherRoutes]
  // Redirect to login if not authenticated
  if (!userRole && pathname.startsWith('/') && !hasRedirected) {
    const response = NextResponse.redirect(loginUrl)
    response.cookies.set('hasRedirected', 'true') // Expires in 60 seconds
    return response
  }

  // // Redirect if user does not have super-admin access
  // if (userRole !== 'SuperAdmin' && superRoutes.includes(pathname)) {
  //   const response = NextResponse.redirect(forbiddenUrl)
  //   response.cookies.set('hasRedirected', 'true') // Expires in 60 seconds
  //   return response
  // }

  // // Redirect if user does not have teacher access
  // if (userRole !== 'Teacher' && teacherRoutes.includes(pathname)) {
  //   const response = NextResponse.redirect(forbiddenUrl)
  //   response.cookies.set('hasRedirected', 'true') // Expires in 60 seconds
  //   return response
  // }

  // // Redirect if user does not have teacher-assistant access
  // if (
  //   userRole !== 'TeacherAssistant' &&
  //   teacherAssistantRoutes.includes(pathname)
  // ) {
  //   const response = NextResponse.redirect(forbiddenUrl)
  //   response.cookies.set('hasRedirected', 'true') // Expires in 60 seconds
  //   return response
  // }

  // // Redirect if user does not have teacher-assistant access
  // if (userRole !== 'DataEntry' && dataEntryRoutes.includes(pathname)) {
  //   const response = NextResponse.redirect(forbiddenUrl)
  //   response.cookies.set('hasRedirected', 'true') // Expires in 60 seconds
  //   return response
  // }

  // return NextResponse.next()
}

// Mock function to get user role from the request
function getUserRole(request: NextRequest): string | null {
  // Implement your logic to retrieve user role from cookies, JWT, etc.
  const decoded: any =
    typeof window !== 'undefined'
      ? jwtDecode(localStorage.getItem('TOKEN') ?? '')
      : null
  const userRole = decoded
    ? decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
    : null

  return userRole
}
