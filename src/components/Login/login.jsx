"use client"
import {Button} from "@/components/ui/button"

import React from 'react'
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

const login = () => {
  return (
    <div>
        <Label htmlFor="name">Name</Label>
        <Input id="name" placeholder="Name" />
        <Label htmlFor="email">Email</Label>
        <Input id="email" placeholder="Email" />
        <Label htmlFor="password">Password</Label>
        <Input id="password" placeholder="Password" type="password" />
        
            <Button type="submit">Login</Button>
    
    </div>
  )
}

export default login