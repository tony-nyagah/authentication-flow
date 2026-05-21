<script setup lang="ts">
const supabase = useSupabaseClient();
const email = ref("");
const loading = ref(false);
const errorMessage = ref("");
const emailSent = ref(false);

const handleForgotPassword = async () => {
    loading.value = true;
    errorMessage.value = "";

    // Tell Supabase to redirect back through /confirm with type=recovery
    // so the confirm page can exchange the code and forward to /reset-password.
    const redirectTo = `${window.location.origin}/confirm?type=recovery`;

    const { error } = await supabase.auth.resetPasswordForEmail(email.value, {
        redirectTo,
    });

    loading.value = false;

    if (error) {
        errorMessage.value = error.message;
        return;
    }

    emailSent.value = true;
};
</script>

<template>
    <main class="flex min-h-screen items-center justify-center bg-neo-bg">
        <div
            class="w-full max-w-md border-4 border-black bg-white p-8 shadow-neo"
        >
            <!-- Success state -->
            <template v-if="emailSent">
                <div class="text-center">
                    <div
                        class="mb-6 border-4 border-black bg-green-300 p-4 shadow-neo"
                    >
                        <p class="text-xl font-black uppercase">
                            Check Your Email
                        </p>
                        <p class="mt-2 text-sm font-bold">
                            We sent a reset link to
                            <strong>{{ email }}</strong
                            >. It may take a minute to arrive.
                        </p>
                    </div>
                    <NuxtLink
                        to="/login"
                        class="inline-block border-4 border-black bg-neo-yellow px-6 py-3 font-black uppercase shadow-neo transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover"
                    >
                        Back to Sign In
                    </NuxtLink>
                </div>
            </template>

            <!-- Form state -->
            <template v-else>
                <h1 class="mb-2 text-3xl font-black uppercase">
                    Forgot Password?
                </h1>
                <p class="mb-6 text-sm font-bold text-black/60">
                    Enter your email and we'll send you a reset link.
                </p>

                <div
                    v-if="errorMessage"
                    class="mb-4 border-4 border-black bg-neo-pink p-3 font-bold text-black shadow-neo"
                >
                    {{ errorMessage }}
                </div>

                <form
                    @submit.prevent="handleForgotPassword"
                    class="flex flex-col gap-4"
                >
                    <div class="flex flex-col gap-1">
                        <label for="email" class="font-bold uppercase"
                            >Email</label
                        >
                        <input
                            id="email"
                            v-model="email"
                            type="email"
                            class="border-4 border-black bg-white p-3 shadow-neo-input focus:outline-none focus:ring-4 focus:ring-neo-yellow"
                            required
                            :disabled="loading"
                        />
                    </div>

                    <button
                        type="submit"
                        :disabled="loading"
                        class="mt-4 border-4 border-black bg-neo-yellow px-6 py-3 font-black uppercase tracking-wide shadow-neo transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover active:translate-x-[4px] active:translate-y-[4px] active:shadow-none disabled:opacity-50"
                    >
                        {{ loading ? "Sending..." : "Send Reset Link" }}
                    </button>

                    <div class="mt-2 text-sm font-bold">
                        <NuxtLink to="/login" class="hover:underline"
                            >Back to Sign In</NuxtLink
                        >
                    </div>
                </form>
            </template>
        </div>
    </main>
</template>
