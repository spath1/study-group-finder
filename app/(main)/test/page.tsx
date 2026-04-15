import { createClient } from "@/lib/supabase/client";


export default async function TestPage() {
    const supabase = createClient();
    const { data } = await supabase.auth.getUser();
    console.log(data);

    const { error: profileError } = await supabase.from("profiles").insert({
        user_id: data.user?.id,
        full_name: "full name",
        major: "major",
        bio: "bio",
        profile_picture_url: "url"
    });

    console.log(profileError);
}

