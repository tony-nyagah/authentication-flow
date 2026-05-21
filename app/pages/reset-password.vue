<script setup lang="ts">
const supabase = useSupabaseClient();
const password = ref("");
const confirmPassword = ref("");
const loading = ref(false);
const errorMessage = ref("");
const success = ref(false);

const handleResetPassword = async () => {
    errorMessage.value = "";

    if (password.value !== confirmPassword.value) {
        errorMessage.value = "Passwords do not match.";
        return;
    }
    if (password.value.length < 6) {
        errorMessage.value = "Password must be at least 6 characters.";
        return;
    }

    loading.value = true;

    const { error } = await supabase.auth.updateUser({
        password: password.value,
    });

    loading.value = false;

    if (error) {
        errorMessage.value = error.message;
        return;
    }

    success.value = true;
    // Sign out so the user starts a clean session with their new password
    await supabase.auth.signOut();
};
</script>

<template>
    <main class="flex min-h-screen items-center justify-center bg-neo-bg">
        <div
            class="w-full max-w-md border-4 border-black bg-white p-8 shadow-neo"
        >
            <!-- Success state -->
            <template v-if="success">
                <div class="text-center">
                    <div
                        class="mb-6 border-4 border-black bg-green-300 p-4 shadow-neo"
                    >
                        <p class="text-xl font-black uppercase">
                            Password Updated!
                        </p>
                        <p class="mt-2 text-sm font-bold">
                            Your password has been changed successfully.
                        </p>
                    </div>
                    <NuxtLink
                        to="/login"
                        class="inline-block border-4 border-black bg-neo-yellow px-6 py-3 font-black uppercase shadow-neo transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover"
                    >
                        Sign In with New Password
                    </NuxtLink>
                </div>
            </template>

            <!-- Form state -->
            <template v-else>
                <h1 class="mb-2 text-3xl font-black uppercase">
                    Reset Password
                </h1>
                <p class="mb-6 text-sm font-bold text-black/60">
                    Choose a strong new password for your account.
                </p>

                <div
                    v-if="errorMessage"
                    class="mb-4 border-4 border-black bg-neo-pink p-3 font-bold text-black shadow-neo"
                >
                    {{ errorMessage }}
                </div>

                <form
                    @submit.prevent="handleResetPassword"
                    class="flex flex-col gap-4"
                >
                    <div class="flex flex-col gap-1">
                        <label for="password" class="font-bold uppercase"
                            >New Password</label
                        >
                        <input
                            id="password"
                            v-model="password"
                            type="password"
                            class="border-4 border-black bg-white p-3 shadow-neo-input focus:outline-none focus:ring-4 focus:ring-neo-yellow"
                            required
                            minlength="6"
                            :disabled="loading"
                        />
                    </div>

                    <div class="flex flex-col gap-1">
                        <label for="confirmPassword" class="font-bold uppercase"
                            >Confirm Password</label
                        >
                        <input
                            id="confirmPassword"
                            v-model="confirmPassword"
                            type="password"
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
                        {{ loading ? "Updating..." : "Set New Password" }}
                    </button>
                </form>
            </template>
        </div>
    </main>
</template>
