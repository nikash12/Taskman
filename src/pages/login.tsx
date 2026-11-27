import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";

interface InpForm {
    email: string,
    password: string,
}
export default function Login() {

    const { register, handleSubmit } = useForm<InpForm>();
    const onSubmitFun: SubmitHandler<InpForm> = (data: InpForm) => {
        console.log(data)
    }
    return (
        <form onSubmit={handleSubmit(onSubmitFun)}>
            <input placeholder="Email" {...register("email", {
                required: "email req",
                pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "email patter is wrong"
                }
            })} />
            <input placeholder="Password" {...register("password", {
                required: "password req",
                minLength: {
                    value: 3,
                    message: "password is invalid"
                }
            })} />
            <button type="submit">Login</button>
        </form>
    );
}
