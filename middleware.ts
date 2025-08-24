import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // 暂时简化中间件，不进行身份验证检查
  // 后续可以添加身份验证逻辑
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * 匹配所有请求路径，除了以下开头的路径：
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
