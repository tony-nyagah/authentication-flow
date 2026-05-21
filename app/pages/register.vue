<script setup lang="ts">
const supabase = useSupabaseClient();
const email = ref("");
const password = ref("");
const loading = ref(false);
const errorMessage = ref("");

const confirmationSent = ref(false);

const handleRegister = async () => {
    loading.value = true;
    errorMessage.value = "";

    const { data, error } = await supabase.auth.signUp({
        email: email.value,
        password: password.value,
    });

    // Always clear the loading spinner regardless of outcome.
    loading.value = false;

    if (error) {
        errorMessage.value = error.message;
        return;
    }

    // null session → email confirmation is required before login is allowed.
    if (data.session === null) {
        confirmationSent.value = true;
        return;
    }

    // Active session → email confirmation is OFF, go straight to the dashboard.
    await navigateTo("/");
};
</script>

<template>
    <main class="flex min-h-screen items-center justify-center bg-neo-bg">
        <div
            class="w-full max-w-md border-4 border-black bg-white p-8 shadow-neo"
        >
            <!-- Email confirmation required state -->
            <template v-if="confirmationSent">
                <div class="text-center">
                    <div
                        class="mb-6 border-4 border-black bg-green-300 p-4 shadow-neo"
                    >
                        <p class="text-xl font-black uppercase">
                            Confirm Your Email
                        </p>
                        <p class="mt-2 text-sm font-bold">
                            We sent a confirmation link to
                            <strong>{{ email }}</strong
                            >. Click it to activate your account.
                        </p>
                    </div>
                    <NuxtLink
                        to="/login"
                        class="inline-block border-4 border-black bg-neo-blue px-6 py-3 font-black uppercase shadow-neo transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover"
                    >
                        Back to Sign In
                    </NuxtLink>
                </div>
            </template>

            <!-- Registration form -->
            <template v-else>
                <h1 class="mb-6 text-3xl font-black uppercase">
                    Create Account
                </h1>

                <div
                    v-if="errorMessage"
                    class="mb-4 border-4 border-black bg-neo-pink p-3 font-bold text-black shadow-neo"
                >
                    {{ errorMessage }}
                </div>

                <form
                    @submit.prevent="handleRegister"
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
                            minlength="6"
                        />
                    </div>

                    <button
                        type="submit"
                        :disabled="loading"
                        class="mt-4 border-4 border-black bg-neo-blue px-6 py-3 font-black uppercase tracking-wide text-black shadow-neo transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover active:translate-x-[4px] active:translate-y-[4px] active:shadow-none disabled:opacity-50"
                    >
                        {{ loading ? "Initializing..." : "Register" }}
                    </button>

                    <div class="mt-4 text-sm font-bold">
                        Already have access?
                        <NuxtLink to="/login" class="hover:underline"
                            >Sign In</NuxtLink
                        >
                    </div>
                </form>
            </template>
        </div>
    </main>
</template>
