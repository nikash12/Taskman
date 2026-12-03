
import { useForm } from "react-hook-form"
import type { SubmitHandler } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"

interface InpForm {
    email: string
    password: string
}

export default function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<InpForm>({ mode: "onChange" })

    const onSubmitFun: SubmitHandler<InpForm> = (data) => {
        console.log(data)
    }

    return (
        <div className="flex flex-1 items-center justify-center px-4 py-10">
            <Card className="w-full max-w-md shadow-lg">
                <CardHeader className="space-y-2">
                    <CardTitle className="text-2xl font-bold">
                        Welcome back
                    </CardTitle>
                    <CardDescription>
                        Login to your TaskMan account to continue.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit(onSubmitFun)} noValidate>
                        <FieldGroup>

                            {/* Email */}
                            <Field>
                                <FieldLabel htmlFor="email">Email address</FieldLabel>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: {
                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                            message: "Invalid email format"
                                        }
                                    })}
                                />
                                <div className="min-h-5">
                                    {errors.email && (
                                        <p className="text-sm text-red-600">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>
                            </Field>

                            {/* Password */}
                            <Field>
                                <div className="flex items-center justify-between">
                                    <FieldLabel htmlFor="password">Password</FieldLabel>
                                    <a
                                        href="#"
                                        className="text-sm underline underline-offset-4"
                                    >
                                        Forgot password?
                                    </a>
                                </div>

                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: {
                                            value: 3,
                                            message: "Password is invalid"
                                        }
                                    })}
                                />
                                <div className="min-h-5">
                                    {errors.password && (
                                        <p className="text-sm text-red-600">
                                            {errors.password.message}
                                        </p>
                                    )}
                                </div>
                            </Field>

                            {/* Submit */}
                            <Field>
                                <Button type="submit" className="w-full">
                                    Login
                                </Button>

                                <FieldDescription className="text-center">
                                    Don't have an account?{" "}
                                    <a
                                        href="/register"
                                        className="font-medium underline underline-offset-4"
                                    >
                                        Sign up
                                    </a>
                                </FieldDescription>
                            </Field>

                        </FieldGroup>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
