<script setup lang="ts">
const supabase = useSupabaseClient();
const user = useSupabaseUser();
const loading = ref(false);

const handleSignOut = async () => {
    loading.value = true;

    const { error } = await supabase.auth.signOut();

    loading.value = false;

    if (error) {
        console.error("Sign out failed:", error.message);
        return;
    }

    await navigateTo("/login");
};

const memberSince = computed(() => {
    if (!user.value?.created_at) return "Unknown";
    return new Date(user.value.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
});
</script>

<template>
    <main class="min-h-screen bg-neo-bg p-6">
        <!-- Header -->
        <header
            class="mb-8 flex items-center justify-between border-b-4 border-black pb-4"
        >
            <h1 class="text-2xl font-black uppercase tracking-tight">
                AuthFlow
            </h1>
            <button
                @click="handleSignOut"
                :disabled="loading"
                class="border-4 border-black bg-neo-pink px-4 py-2 font-black uppercase shadow-neo transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover active:translate-x-[4px] active:translate-y-[4px] active:shadow-none disabled:opacity-50"
            >
                {{ loading ? "Signing Out..." : "Sign Out" }}
            </button>
        </header>

        <!-- Content -->
        <div class="mx-auto max-w-3xl space-y-6">
            <!-- Welcome banner -->
            <div class="border-4 border-black bg-neo-yellow p-6 shadow-neo">
                <p
                    class="text-xs font-bold uppercase tracking-widest text-black/60"
                >
                    Welcome back
                </p>
                <h2 class="mt-1 text-3xl font-black uppercase">You're in.</h2>
                <p class="mt-2 font-bold">{{ user?.email }}</p>
            </div>

            <!-- Account details -->
            <div class="border-4 border-black bg-white p-6 shadow-neo">
                <h3 class="mb-4 text-lg font-black uppercase tracking-wide">
                    Account Details
                </h3>
                <div class="space-y-3">
                    <div
                        class="flex flex-col gap-1 border-b-2 border-black/10 pb-3 sm:flex-row sm:items-center sm:gap-4"
                    >
                        <span
                            class="w-32 text-xs font-black uppercase tracking-widest text-black/50"
                            >User ID</span
                        >
                        <span class="break-all font-mono text-sm font-bold">{{
                            user?.id
                        }}</span>
                    </div>
                    <div
                        class="flex flex-col gap-1 border-b-2 border-black/10 pb-3 sm:flex-row sm:items-center sm:gap-4"
                    >
                        <span
                            class="w-32 text-xs font-black uppercase tracking-widest text-black/50"
                            >Email</span
                        >
                        <span class="font-bold">{{ user?.email }}</span>
                    </div>
                    <div
                        class="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4"
                    >
                        <span
                            class="w-32 text-xs font-black uppercase tracking-widest text-black/50"
                            >Member Since</span
                        >
                        <span class="font-bold">{{ memberSince }}</span>
                    </div>
                </div>
            </div>

            <!-- Session status -->
            <div class="border-4 border-black bg-neo-blue p-6 shadow-neo">
                <h3 class="mb-3 text-lg font-black uppercase">
                    Session Status
                </h3>
                <div class="flex flex-wrap gap-2">
                    <span
                        class="border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    >
                        ✓ Authenticated
                    </span>
                    <span
                        class="border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    >
                        ✓ Session Active
                    </span>
                    <span
                        class="border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    >
                        ✓ Protected Route
                    </span>
                </div>
            </div>
        </div>
    </main>
</template>
