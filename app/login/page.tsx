"use client";

import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-900 flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8">

          <div className="text-center mb-8">

            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center text-4xl">
              👨‍💻
            </div>

            <h1 className="text-4xl font-bold text-white">
              CRUD System
            </h1>

            <p className="text-gray-200 mt-2">
              Gerenciamento de Usuários
            </p>

          </div>

          <div className="space-y-4">

            <input
              type="email"
              placeholder="Digite seu e-mail"
              className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="password"
              placeholder="Digite sua senha"
              className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button
              onClick={() => router.push("/users")}
              className="w-full bg-white text-blue-900 font-bold py-4 rounded-xl hover:scale-105 transition duration-300"
            >
              Entrar
            </button>

            <button
              onClick={() => router.push("/cadastro")}
              className="w-full border border-white text-white py-4 rounded-xl hover:bg-white hover:text-blue-900 transition duration-300"
            >
              Criar Conta
            </button>

          </div>

          <div className="text-center mt-8 text-gray-300 text-sm">
            Sistema desenvolvido com Next.js + NestJS + MongoDB
          </div>

        </div>

      </div>

    </div>
  );
}