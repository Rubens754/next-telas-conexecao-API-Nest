"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { api } from "../../services/api";

type User = {
  nome: string;
  email: string;
  idade: number;
};

export default function Cadastro() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
  } = useForm<User>();

  async function onSubmit(data: User) {
    try {
      await api.post("/users", data);

      alert("Usuário cadastrado com sucesso!");

      reset();

      router.push("/users");
    } catch (error) {
      console.error(error);
      alert("Erro ao cadastrar usuário.");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-900 flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8">

          <div className="text-center mb-8">

            <h1 className="text-4xl font-bold text-white">
              Cadastro
            </h1>

            <p className="text-gray-200 mt-2">
              Crie um novo usuário
            </p>

          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >

            <input
              type="text"
              placeholder="Nome"
              {...register("nome")}
              className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              {...register("email")}
              className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none"
            />

            <input
              type="number"
              placeholder="Idade"
              {...register("idade", {
                valueAsNumber: true,
              })}
              className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none"
            />

            <button
              type="submit"
              className="w-full bg-white text-blue-900 font-bold py-4 rounded-xl hover:scale-105 transition duration-300"
            >
              Cadastrar
            </button>

            <button
              type="button"
              onClick={() => router.push("/login")}
              className="w-full border border-white text-white py-4 rounded-xl hover:bg-white hover:text-blue-900 transition duration-300"
            >
              Voltar
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}