import { useForm } from 'react-hook-form'

interface RegisterForm {
    name: string,
    email: string,
    password: string,
    confirmPassword: string
}
function Register() {
    const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>()
    const onRegister = (data: RegisterForm) => {
        console.log(data)
    }
    return (
        <form className="flex flex-col gap-4 w-full max-w-lg m-auto border-2 p-6 rounded-lg" onSubmit={handleSubmit(onRegister)}>
            <div className="flex items-center gap-4">
                <label>Name</label>
                <input className='bg-gray-200 border' {...register("name", {
                    minLength: 3,
                    required: "Name is required"
                })} />
            </div>
            {errors.name && <p className='text-red-500 text-sm'>{errors.name.message}</p>}
            <div className="flex items-center gap-4" >
                <label>Email</label>
                <input className='bg-gray-200 border' {...register("email", {
                    pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Invalid email format",
                    },
                    required: "Email is required"
                })} />
            </div>
            {errors.email && <p className='text-red-500 text-sm'>{errors.email.message}</p>}
            <div className="flex items-center gap-4">
                <label>Password</label>
                <input className='bg-gray-200 border'  {...register("password", {
                    minLength: 3,
                    required: "Enter Password to proceed"
                })} />
            </div>
            {errors.password && <p className='text-red-500 text-sm'>{errors.password.message}</p>}
            <div className="flex items-center gap-4">
                <label>ConfirmPassword</label>
                <input className='bg-gray-200 border' {...register("confirmPassword", {
                    minLength: 3,
                    required: "Enter ConfirmPassword to proceed",
                })} />
            </div>
            {errors.confirmPassword && <p className='text-red-500 text-sm'>{errors.confirmPassword.message}</p>}
            <button type='submit'>Register</button>
        </form>
    )
}

export default Register
