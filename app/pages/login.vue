<script setup lang="ts">
const supabase = useSupabaseClient();
const email = ref("");
const password = ref("");
const loading = ref(false);
const errorMessage = ref("");

const handleLogin = async () => {
    loading.value = true;
    errorMessage.value = "";

    const { error } = await supabase.auth.signInWithPassword({
        email: email.value,
        password: password.value,
    });

    loading.value = false;

    if (error) {
        errorMessage.value = error.message;
        return;
    }

    await navigateTo("/");
};
</script>

<template>
    <main class="flex min-h-screen items-center justify-center bg-neo-bg">
        <div
            class="w-full max-w-md border-4 border-black bg-white p-8 shadow-neo"
        >
            <h1 class="mb-6 text-3xl font-black uppercase">Sign In</h1>

            <div
                v-if="errorMessage"
                class="mb-4 border-4 border-black bg-neo-pink p-3 font-bold text-black shadow-neo"
            >
                {{ errorMessage }}
            </div>

            <form @submit.prevent="handleLogin" class="flex flex-col gap-4">
                <div class="flex flex-col gap-1">
                    <label for="email" class="font-bold uppercase">Email</label>
                    <input
                        id="email"
                        v-model="email"
                        type="email"
                        class="border-4 border-black bg-white p-3 shadow-neo-input focus:outline-none focus:ring-4 focus:ring-neo-pink"
                        required
                        :disabled="loading"
                    />
                </div>

                <div class="flex flex-col gap-1">
                    <label for="password" class="font-bold uppercase"
                        >Password</label
                    >
                    <input
                        id="password"
                        v-model="password"
                        type="password"
                        class="border-4 border-black bg-white p-3 shadow-neo-input focus:outline-none focus:ring-4 focus:ring-neo-pink"
                        required
                        :disabled="loading"
                    />
                </div>

                <button
                    type="submit"
                    :disabled="loading"
                    class="mt-4 border-4 border-black bg-neo-yellow px-6 py-3 font-black uppercase tracking-wide shadow-neo transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover active:translate-x-[4px] active:translate-y-[4px] active:shadow-none disabled:opacity-50"
                >
                    {{ loading ? "Authenticating..." : "Enter System" }}
                </button>

                <div
                    class="mt-4 flex items-center justify-between text-sm font-bold"
                >
                    <NuxtLink to="/forgot-password" class="hover:underline"
                        >Forgot Password?</NuxtLink
                    >
                    <NuxtLink to="/register" class="hover:underline"
                        >Create Account</NuxtLink
                    >
                </div>
            </form>
        </div>
    </main>
</template>
