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
    <main className="relative bg-slate-950 min-h-svh overflow-hidden text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.35),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.25),transparent_30%),linear-gradient(135deg,#020617,#0f172a)] pointer-events-none" />

      <div className="relative items-center gap-10 grid lg:grid-cols-[1.1fr_0.9fr] mx-auto px-6 py-10 max-w-6xl min-h-svh">
        <section className="hidden lg:block">
          <p className="inline-block bg-white/5 mb-4 px-4 py-1 border border-white/20 rounded-full text-slate-300 text-sm tracking-wide">
            Dashboard Access
          </p>
          <h1 className="max-w-xl font-bold text-white text-5xl leading-tight">
            Secure login for your workspace
          </h1>
          <p className="mt-6 max-w-lg text-slate-300 text-lg">
            Manage projects, monitor activity, and collaborate faster from one place.
          </p>
        </section>

        <Card className="bg-white/90 shadow-2xl backdrop-blur mx-auto py-8 border-white/20 w-full max-w-md text-slate-900">
          <CardHeader className="space-y-2">
            <CardTitle className="text-3xl">Create Account</CardTitle>
            <CardDescription className="text-slate-500">
              Enter your details below to create your account.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form className="gap-5 grid" onSubmit={handleSubmit(onSubmit)}>
              <div className="gap-2 grid">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  {...register('name')}
                />
                {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
              </div>

              <div className="gap-2 grid">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  {...register('email')}
                />
                {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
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
                      className="inline-flex justify-center items-center rounded-sm w-7 h-7 text-slate-500 hover:text-slate-900"
                    >
                      {showNewPassword ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                    </button>
                  </InputGroupAddon>
                </InputGroup>
                {errors.newPassword && (
                  <span className="text-red-500 text-sm">{errors.newPassword.message}</span>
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
                      className="inline-flex justify-center items-center rounded-sm w-7 h-7 text-slate-500 hover:text-slate-900"
                    >
                      {showConfirmPassword ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                    </button>
                  </InputGroupAddon>
                </InputGroup>
                {errors.confirmPassword && (
                  <span className="text-red-500 text-sm">{errors.confirmPassword.message}</span>
                )}
              </Field>

              <Button type="submit" className="bg-slate-900 hover:bg-slate-800 mt-1 w-full text-white">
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