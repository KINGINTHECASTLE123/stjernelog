<script>
  import { onMount } from "svelte";
  import { navigate } from "svelte-routing";
  import { user } from "../../stores/user.js";

  let { children } = $props();
  let allowed = $state(false);

  onMount(async () => {
    try {
      const response = await fetch("/api/profile");

      if (!response.ok) {
        navigate("/login");
        return;
      }

      const { data } = await response.json();
      user.set(data);
      allowed = true;
    } catch {
      navigate("/login");
    }
  });
</script>

{#if allowed}
  {@render children?.()}
{:else}
  <p>Checking login...</p>
{/if}
