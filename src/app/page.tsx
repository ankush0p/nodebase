import { Button } from '@/components/ui/button'
import prisma from '@/lib/db'
import React from 'react'

export default async function page() {
  const users = await prisma.user.findMany()
  return (
    <div className="min-h-screen min-w-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-2xl font-bold">Users</h1>
        <ul className="flex flex-col gap-2">
          {users.map((user) => (
            <li key={user.id} className="flex items-center gap-4">
              <span>{user.name}</span>
              <span>{user.email}</span>
              <Button variant="outline" size="sm">
                View
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
