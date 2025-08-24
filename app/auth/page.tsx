import AuthForm from '@/components/auth/auth-form'

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">欢迎使用AI起名</h1>
          <p className="text-gray-600">请登录或注册以继续使用</p>
        </div>
        <AuthForm />
      </div>
    </div>
  )
}
