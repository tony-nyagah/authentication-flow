<script setup lang="ts">
const supabase = useSupabaseClient();
const route = useRoute();
const errorMessage = ref("");

onMounted(async () => {
    const code = route.query.code as string;
    const type = route.query.type as string;

    if (!code) {
        errorMessage.value = "Invalid or expired confirmation link.";
        return;
    }

    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
        errorMessage.value = error.message;
        return;
    }

    // type=recovery means the user clicked a password reset link
    await navigateTo(type === "recovery" ? "/reset-password" : "/");
});
</script>

<template>
    <main class="flex min-h-screen items-center justify-center bg-neo-bg">
        <div
            class="w-full max-w-md border-4 border-black bg-white p-8 text-center shadow-neo"
        >
            <!-- Error state -->
            <div v-if="errorMessage">
                <div
                    class="mb-6 border-4 border-black bg-neo-pink p-4 font-bold text-black shadow-neo"
                >
                    <p class="text-lg font-black uppercase">Link Invalid</p>
                    <p class="mt-1 text-sm">{{ errorMessage }}</p>
                </div>
                <NuxtLink
                    to="/login"
                    class="inline-block border-4 border-black bg-neo-yellow px-6 py-3 font-black uppercase shadow-neo transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover"
                >
                    Back to Sign In
                </NuxtLink>
            </div>

            <!-- Loading state -->
            <div v-else>
                <div class="mb-4 flex justify-center">
                    <div
                        class="h-12 w-12 animate-spin border-4 border-black border-t-neo-yellow"
                    ></div>
                </div>
                <h1 class="text-2xl font-black uppercase">Confirming…</h1>
                <p class="mt-2 font-bold text-black/60">
                    Please wait while we verify your link.
                </p>
            </div>
        </div>
    </main>
</template>
