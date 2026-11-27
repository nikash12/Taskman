import { useForm } from "react-hook-form"
import type { SubmitHandler } from "react-hook-form"

interface registerForm {
    name: string,
    email: string,
    password: string,
    confirmPassword: string
}
const Register = () => {
    const { register, handleSubmit } = useForm<registerForm>();
    const onRegister: SubmitHandler<registerForm> = (data: registerForm) => {
        console.log(data)
    }
    return (
        <form onSubmit={handleSubmit(onRegister)}>
            <label>Enter name</label>
            <input {...register("name")} />
            <label>Enter email</label>
            <input {...register("email")} />
            <label>Enter password</label>
            <input {...register("password")} />
            <label>Confirm password</label>
            <input {...register("confirmPassword")} />
            <button type="submit">register</button>
        </form>
    )
}

export default Register
