import { useQueryClient } from "@tanstack/react-query"
import { deleteUser } from "../api"
import type { User } from "../types"
import createUsersQueryOptions from "../queryOptions/createUsersQueryOptions"

// lucide-react icons
import { Mail, User as UserIcon, Trash2, Shield } from "lucide-react"

type CardProps = {
  user: User
}

export default function Card({ user }: CardProps) {
  const { age, email, id, name, role } = user
  const queryClient = useQueryClient()

  const handleDelete = async (id: string) => {
    await deleteUser(id)
    queryClient.invalidateQueries({
      queryKey: createUsersQueryOptions().queryKey,
    })
  }

  return (
    <div className="bg-slate-900 shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden border border-slate-600 relative w-96">
      {/* Delete button */}
      <button
        onClick={() => handleDelete(user.id)}
        className="absolute top-3 right-3 p-2 rounded-full bg-slate-800 hover:bg-red-800 transition-colors duration-200 cursor-pointer"
        aria-label="Delete user"
      >
        <Trash2 className="w-5 h-5 text-red-500" />
      </button>

      <div className="p-6">
        {/* Avatar + Name */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-slate-800 text-slate-500 font-bold text-4xl">
            {name[0].toUpperCase()}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-200 flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-slate-500" />
              {name}
            </h3>
            <p className="text-md text-slate-400">Age: {age}</p>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-slate-200">
            <Mail className="w-5 h-5 text-slate-500" />
            <span>{email}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-200">
            <Shield className="w-5 h-5 text-slate-500" />
            <span>{role || "Guest"}</span>
          </div>
          <div className="text-sm text-slate-400 mt-2">ID: {id}</div>
        </div>
      </div>
    </div>
  )
}
