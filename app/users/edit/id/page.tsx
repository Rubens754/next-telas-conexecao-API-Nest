"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams, useRouter } from "next/navigation";
import { api } from "../../../../services/api";

interface User {
  nome: string;
  email: string;
  idade: number;
}

export default function EditarUsuario() {
  const { id } = useParams();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
  } = useForm<User>();

  async function carregarUsuario() {
    try {
      const response = await api.get(`/users/${id}`);

      setValue("nome", response.data.nome);
      setValue("email", response.data.email);
      setValue("idade", response.data.idade);
    } catch (error) {
      console.error(error);
    }
  }

  async function onSubmit(data: User) {
    try {
      await api.patch(`/users/${id}`, data);

      alert("Usuário atualizado com sucesso!");

      router.push("/users");
    } catch (error) {
      console.error(error);
      alert("Erro ao atualizar usuário.");
    }
  }

  useEffect(() => {
    carregarUsuario();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-900 flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8">

          <div className="text-center mb-8">

            <h1 className="text-4xl font-bold text-white">
              Editar Usuário
            </h1>

            <p className="text-gray-200 mt-2">
              Atualize os dados do usuário
            </p>

          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >

            <input
              {...register("nome")}
              placeholder="Nome"
              className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20"
            />

            <input
              {...register("email")}
              placeholder="Email"
              className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20"
            />

            <input
              type="number"
              {...register("idade", {
                valueAsNumber: true,
              })}
              placeholder="Idade"
              className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20"
            />

            <button
              type="submit"
              className="w-full bg-white text-blue-900 font-bold py-4 rounded-xl hover:scale-105 transition"
            >
              Atualizar
            </button>

            <button
              type="button"
              onClick={() => router.push("/users")}
              className="w-full border border-white text-white py-4 rounded-xl hover:bg-white hover:text-blue-900 transition"
            >
              Voltar
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}