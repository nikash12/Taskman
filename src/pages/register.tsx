
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from '@/components/ui/field'

interface RegisterForm {
    name: string
    email: string
    password: string
    confirmPassword: string
}

function Register() {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<RegisterForm>({ mode: "onChange" })

    const onRegister = (data: RegisterForm) => {
        console.log(data)
    }

    return (
        <div className="flex flex-1 items-center justify-center px-4 py-10">
            <Card className="w-full max-w-md shadow-lg">
                <CardHeader className="space-y-2">
                    <CardTitle className="text-2xl font-bold">
                        Create an account
                    </CardTitle>
                    <CardDescription>
                        Get started with TaskMan. Create your account below.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit(onRegister)} noValidate>
                        <FieldGroup>

                            {/* Name */}
                            <Field>
                                <FieldLabel htmlFor="name">Full name</FieldLabel>
                                <Input
                                    id="name"
                                    type="text"
                                    placeholder="John Doe"
                                    {...register("name", {
                                        minLength: {
                                            value: 3,
                                            message: "Minimum 3 characters required"
                                        },
                                        required: "Name is required"
                                    })}
                                />
                                <div className="min-h-5">
                                    {errors.name && (
                                        <p className="text-sm text-red-600">
                                            {errors.name.message}
                                        </p>
                                    )}
                                </div>
                            </Field>

                            {/* Email */}
                            <Field>
                                <FieldLabel htmlFor="email">Email address</FieldLabel>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    {...register("email", {
                                        pattern: {
                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                            message: "Invalid email format"
                                        },
                                        required: "Email is required"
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
                                <FieldLabel htmlFor="password">Password</FieldLabel>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Create a password"
                                    {...register("password", {
                                        minLength: {
                                            value: 3,
                                            message: "Minimum 3 characters required"
                                        },
                                        required: "Enter password to proceed",
                                        deps: ["confirmPassword"]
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

                            {/* Confirm Password */}
                            <Field>
                                <FieldLabel htmlFor="confirmPassword">
                                    Confirm password
                                </FieldLabel>
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    placeholder="Re-enter your password"
                                    {...register("confirmPassword", {
                                        minLength: {
                                            value: 3,
                                            message: "Minimum 3 characters required"
                                        },
                                        required: "Confirm your password",
                                        validate: (value, formValues) =>
                                            value === formValues.password ||
                                            "Passwords don't match"
                                    })}
                                />
                                <div className="min-h-5">
                                    {errors.confirmPassword && (
                                        <p className="text-sm text-red-600">
                                            {errors.confirmPassword.message}
                                        </p>
                                    )}
                                </div>
                            </Field>

                            {/* Submit */}
                            <Field>
                                <Button type="submit" className="w-full">
                                    Create account
                                </Button>
                                <FieldDescription className="text-center">
                                    Already have an account?{' '}
                                    <a href="/login" className="font-medium underline underline-offset-4">
                                        Sign in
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

export default Register
