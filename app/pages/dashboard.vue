<script setup lang="ts">
const user = useSupabaseUser();
const supabase = useSupabaseClient();

const handleSignOut = async () => {
    await supabase.auth.signOut();
    // The Nuxt module will automatically catch the session state change
    // and bounce the user back to /login, but we can be explicit:
    await navigateTo("/login");
};
</script>

<template>
    <main
        class="flex min-h-screen flex-col items-center justify-center bg-neo-bg p-4"
    >
        <div
            class="w-full max-w-2xl border-4 border-black bg-white p-8 shadow-neo"
        >
            <div
                class="mb-8 flex items-center justify-between border-b-4 border-black pb-4"
            >
                <h1 class="text-3xl font-black uppercase">Dashboard</h1>
                <button
                    @click="handleSignOut"
                    class="border-4 border-black bg-neo-pink px-4 py-2 font-bold uppercase shadow-neo transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
                >
                    Sign Out
                </button>
            </div>

            <div class="flex flex-col gap-4">
                <div class="border-4 border-black p-4 shadow-neo-input">
                    <p class="text-sm font-bold uppercase text-gray-500">
                        Authenticated Email
                    </p>
                    <p class="text-xl font-black">{{ user?.email }}</p>
                </div>

                <div class="border-4 border-black p-4 shadow-neo-input">
                    <p class="text-sm font-bold uppercase text-gray-500">
                        User ID
                    </p>
                    <p class="font-mono text-sm font-bold">{{ user?.id }}</p>
                </div>

                <div class="border-4 border-black p-4 shadow-neo-input">
                    <p class="text-sm font-bold uppercase text-gray-500">
                        Last Sign In
                    </p>
                    <p class="font-mono text-sm font-bold">
                        {{ new Date(user?.last_sign_in_at).toLocaleString() }}
                    </p>
                </div>
            </div>
        </div>
    </main>
</template>
