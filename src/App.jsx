import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Label } from './components/ui/label'
import { Input } from './components/ui/input'
import { Button } from './components/ui/button'
import { Field, FieldLabel } from './components/ui/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from './components/ui/input-group'
import { EyeIcon, EyeOffIcon } from 'lucide-react'
import { useForm } from 'react-hook-form'
import * as z from "zod";
import { zodResolver } from '@hookform/resolvers/zod'


const signupSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().min(1, 'Email is required').pipe(z.email('Invalid email address')),
  newPassword: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(1, 'Confirm password is required'),
}).refine(
  (data) => data.newPassword === data.confirmPassword,
  {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

const App = () => {
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
  })

  const onSubmit = (data) => {
    console.log('Form submitted:', data)
  }
  console.log("re-render");


  return (
    <main className="relative min-h-svh overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.35),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.25),transparent_30%),linear-gradient(135deg,#020617,#0f172a)]" />

      <div className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-10 px-6 py-10 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden lg:block">
          <p className="mb-4 inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-sm tracking-wide text-slate-300">
            Dashboard Access
          </p>
          <h1 className="max-w-xl text-5xl font-bold leading-tight text-white">
            Secure login for your workspace
          </h1>
          <p className="mt-6 max-w-lg text-lg text-slate-300">
            Manage projects, monitor activity, and collaborate faster from one place.
          </p>
        </section>

        <Card className="mx-auto w-full max-w-md border-white/20 bg-white/90 py-8 text-slate-900 shadow-2xl backdrop-blur">
          <CardHeader className="space-y-2">
            <CardTitle className="text-3xl">Create Account</CardTitle>
            <CardDescription className="text-slate-500">
              Enter your details below to create your account.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  {...register('name')}
                />
                {errors.name && <span className="text-sm text-red-500">{errors.name.message}</span>}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  {...register('email')}
                />
                {errors.email && <span className="text-sm text-red-500">{errors.email.message}</span>}
              </div>

              <Field>
                <FieldLabel htmlFor="new-password">New Password</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="new-password"
                    type={showNewPassword ? 'text' : 'password'}
                    autoComplete="off"
                    placeholder="Enter new password"
                    {...register('newPassword')}
                  />
                  <InputGroupAddon align="inline-end">
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((prev) => !prev)}
                      aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-slate-500 hover:text-slate-900"
                    >
                      {showNewPassword ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                    </button>
                  </InputGroupAddon>
                </InputGroup>
                {errors.newPassword && (
                  <span className="text-sm text-red-500">{errors.newPassword.message}</span>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="confirm-password">Confirm Password</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id="confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm password"
                    autoComplete="off"
                    {...register('confirmPassword')}
                  />
                  <InputGroupAddon align="inline-end">
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-slate-500 hover:text-slate-900"
                    >
                      {showConfirmPassword ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                    </button>
                  </InputGroupAddon>
                </InputGroup>
                {errors.confirmPassword && (
                  <span className="text-sm text-red-500">{errors.confirmPassword.message}</span>
                )}
              </Field>

              <Button type="submit" className="mt-1 w-full bg-slate-900 text-white hover:bg-slate-800">
                Sign up
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

export default App