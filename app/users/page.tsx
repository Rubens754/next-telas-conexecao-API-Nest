"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../services/api";

interface User {
  _id: string;
  nome: string;
  email: string;
  idade: number;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const router = useRouter();

  async function carregarUsuarios() {
    try {
      const response = await api.get("/users");
      setUsers(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function excluir(id: string) {
    const confirmar = confirm(
      "Deseja realmente excluir este usuário?"
    );

    if (!confirmar) return;

    try {
      await api.delete(`/users/${id}`);
      carregarUsuarios();
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    carregarUsuarios();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-4xl font-bold text-slate-800">
              Usuários
            </h1>

            <p className="text-slate-500">
              Gerencie os usuários cadastrados
            </p>
          </div>

          <button
            onClick={() => router.push("/cadastro")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
          >
            Novo Usuário
          </button>

        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <table className="w-full">

            <thead className="bg-slate-800 text-white">

              <tr>
                <th className="p-4 text-left">
                  Nome
                </th>

                <th className="p-4 text-left">
                  Email
                </th>

                <th className="p-4 text-left">
                  Idade
                </th>

                <th className="p-4 text-center">
                  Ações
                </th>
              </tr>

            </thead>

            <tbody>

              {users.map((user) => (

                <tr
                  key={user._id}
                  className="border-b"
                >

                  <td className="p-4">
                    {user.nome}
                  </td>

                  <td className="p-4">
                    {user.email}
                  </td>

                  <td className="p-4">
                    {user.idade}
                  </td>

                  <td className="p-4 flex gap-2 justify-center">

                    <button
                      onClick={() =>
                        router.push(
                          `/users/edit/${user._id}`
                        )
                      }
                      className="bg-amber-500 text-white px-4 py-2 rounded-lg"
                    >
                      Editar
                    </button>

                    <button
                      onClick={() =>
                        excluir(user._id)
                      }
                      className="bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Excluir
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}