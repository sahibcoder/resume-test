"use client"
import React from 'react'
 
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
const Register = () => {
  return (
    <div>
      <Label htmlFor="name">Name</Label>
      <Input id="name" placeholder="Name" />
      <Label htmlFor="email">Email</Label>
      <Input id="email" placeholder="Email" />
      <Label htmlFor="password">Password</Label>
      <Input id="password" placeholder="Password" type="password" />
      <Label htmlFor="confirm-password">Confirm Password</Label>
      <Input id="confirm-password" placeholder="Confirm Password" type="password" />
      <Button type="submit">Register</Button>
    </div>
  )
}

export default Register