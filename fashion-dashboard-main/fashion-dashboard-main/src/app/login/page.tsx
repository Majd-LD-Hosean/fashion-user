import { BottomShapeLogin, Logo, TopShapeLogin } from '@/assets/svgs'
import Login from '@/components/pages/login'

function LoginPage() {
  return (
    <div className="relative flex h-screen w-full items-center justify-center">
      <div className="relative z-10 w-2/3 max-w-[450px]">
        <TopShapeLogin className="absolute left-0 top-0 -z-10 -translate-x-[20%] -translate-y-1/2" />
        <div className="flex w-full flex-col justify-center gap-8 rounded-md bg-white p-8 ">
          <div className="flex flex-col items-center gap-3">
            <Logo className="text-primary-500 w-24" />
            <p className="text-2xl font-bold text-primary-500">
              hamza <span className="text-secondary-500">oliver</span> factory
            </p>
          </div>
          <Login />
        </div>
        <BottomShapeLogin className="absolute bottom-0 right-0 -z-10 translate-x-1/3 translate-y-1/3" />
      </div>
    </div>
  )
}

export default LoginPage
