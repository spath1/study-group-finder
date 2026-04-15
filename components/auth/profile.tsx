"use client";

import {
  BookOpen,
  Edit2,
  GraduationCap,
  Mail,
  Upload,
} from "lucide-react";
import Image from "next/image";
import React from "react";
import { createClient } from "@/lib/supabase/client";

type ProfileRow = {
  user_id: string;
  full_name: string | null;
  email: string | null;
  is_professor: string | null;
  major: string | null;
  bio: string | null;
  profile_picture_url: string | null;
};

type EnrolledCourse = {
  id: string;
  course_code: string;
};

const defaultPhotoUrl =
  "data:image/png;base64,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";

export function ProfilePage() {
  const supabase = React.useMemo(() => createClient(), []);

  const [isEditing, setIsEditing] = React.useState(false);
  const [isChangingPassword, setIsChangingPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  const [profile, setProfile] = React.useState<ProfileRow | null>(null);
  const [enrolledCourses, setEnrolledCourses] = React.useState<EnrolledCourse[]>([]);
  const [profilePhoto, setProfilePhoto] = React.useState<File | null>(null);
  const [photoError, setPhotoError] = React.useState<string | null>(null);
  const [isUploadingPhoto, setIsUploadingPhoto] = React.useState(false);
  const [authEmail, setAuthEmail] = React.useState("");
  const [bio, setBio] = React.useState("");
  const [passwords, setPasswords] = React.useState({
    new: "",
    confirm: "",
  });

  React.useEffect(() => {
    const loadProfile = async () => {
      setIsLoading(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setIsLoading(false);
        return;
      }

      setAuthEmail(user.email ?? "");

      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (profileError || !profileData) {
        setIsLoading(false);
        return;
      }

      setProfile(profileData);
      setBio(profileData.bio ?? "");

      const { data: profileCourses } = await supabase
        .from("profile_courses")
        .select("course_id")
        .eq("profile_id", user.id);

      const courseIds =
        profileCourses?.map((course) => course.course_id).filter(Boolean) ?? [];

      if (courseIds.length) {
        const { data: courses } = await supabase
          .from("courses")
          .select("id, course_code")
          .in("id", courseIds);

        setEnrolledCourses(courses ?? []);
      } else {
        setEnrolledCourses([]);
      }

      setIsLoading(false);
    };

    loadProfile();
  }, [supabase]);

  const handleSaveBio = async () => {
    if (!profile) return;

    const { error } = await supabase
      .from("profiles")
      .update({ bio })
      .eq("user_id", profile.user_id);

    if (error) {
      alert("Failed to save bio.");
      return;
    }

    setProfile({
      ...profile,
      bio,
    });
    setIsEditing(false);
  };

  const handleProfilePhotoUpload = async () => {
    if (!profile || !profilePhoto) return;

    setPhotoError(null);
    setIsUploadingPhoto(true);

    const fileExt = profilePhoto.name.split(".").pop();
    const filePath = `${profile.user_id}-${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("profile-picture")
      .upload(filePath, profilePhoto);

    if (uploadError) {
      setPhotoError(uploadError.message);
      setIsUploadingPhoto(false);
      return;
    }

    const { data: publicUrlData } = supabase.storage
      .from("profile-picture")
      .getPublicUrl(filePath);

    const { error: profileError } = await supabase
      .from("profiles")
      .update({ profile_picture_url: publicUrlData.publicUrl })
      .eq("user_id", profile.user_id);

    if (profileError) {
      setPhotoError(profileError.message);
      setIsUploadingPhoto(false);
      return;
    }

    setProfile({
      ...profile,
      profile_picture_url: publicUrlData.publicUrl,
    });
    setProfilePhoto(null);
    setIsUploadingPhoto(false);
  };

  const handlePasswordChange = async () => {
    if (!passwords.new || !passwords.confirm) {
      alert("Please fill out both password fields.");
      return;
    }

    if (passwords.new !== passwords.confirm) {
      alert("New password and confirmation do not match!");
      return;
    }

    const { error } = await supabase.auth.updateUser({
      password: passwords.new,
    });

    if (error) {
      alert(error.message || "Failed to update password.");
      return;
    }

    setIsChangingPassword(false);
    setPasswords({ new: "", confirm: "" });
    alert("Password updated successfully.");
  };

  const displayName = profile?.full_name || "No name set";
  const displayEmail = authEmail || profile?.email || "No email set";
  const displayRole =
    profile?.is_professor === "professor"
      ? "Professor"
      : "Student";
  const displayMajor = profile?.major || "No major set";
  const displayPhoto = profile?.profile_picture_url || defaultPhotoUrl;

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-muted-foreground">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground mb-2">
          Profile
        </h1>
        <p className="text-muted-foreground">
          Manage your account and study activity
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-border p-6 shadow-sm sticky top-24">
            <div className="flex flex-col items-center mb-6">
              <div className="relative mb-4">
                <Image
                  src={displayPhoto}
                  alt={displayName}
                  width={128}
                  height={128}
                  unoptimized
                  className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                />
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-1">
                {displayName}
              </h2>
              <p className="text-muted-foreground text-sm mb-4">
                {displayRole}
              </p>
              <div className="w-full space-y-2">
                <label className="flex items-center justify-center gap-2 px-4 py-2 border border-border rounded-lg cursor-pointer hover:bg-muted transition-colors text-sm">
                  <Upload className="w-4 h-4" />
                  <span>{profilePhoto ? profilePhoto.name : "Choose photo"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(event) => {
                      setProfilePhoto(event.target.files?.[0] ?? null);
                      setPhotoError(null);
                    }}
                  />
                </label>
                {profilePhoto && (
                  <button
                    type="button"
                    onClick={handleProfilePhotoUpload}
                    disabled={isUploadingPhoto}
                    className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm disabled:opacity-60"
                  >
                    {isUploadingPhoto ? "Uploading..." : "Save Photo"}
                  </button>
                )}
                {photoError && (
                  <p className="text-red-500 text-sm">{photoError}</p>
                )}
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-border">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground">{displayEmail}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <GraduationCap className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground">{displayMajor}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-border p-8 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-foreground">About</h3>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  <span>Edit</span>
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setBio(profile?.bio ?? "");
                      setIsEditing(false);
                    }}
                    className="px-4 py-2 text-sm border border-border rounded-lg hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveBio}
                    className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    Save
                  </button>
                </div>
              )}
            </div>

            {isEditing ? (
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                rows={4}
              />
            ) : (
              <p className="text-foreground leading-relaxed">
                {bio || "No bio added yet."}
              </p>
            )}
          </div>

          <div className="bg-white rounded-xl border border-border p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Enrolled Courses
            </h3>

            <div className="p-3 bg-muted rounded-lg">
              {enrolledCourses.length ? (
                <div className="flex flex-wrap gap-2">
                  {enrolledCourses.map((course) => (
                    <span
                      key={course.id}
                      className="text-sm text-foreground bg-white border border-border rounded-md px-3 py-1"
                    >
                      {course.course_code}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-sm text-foreground">
                  No enrolled courses available yet.
                </span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-8 shadow-sm">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Account Settings
            </h3>

            {!isChangingPassword ? (
              <button
                onClick={() => setIsChangingPassword(true)}
                className="w-full text-left px-4 py-3 border border-border rounded-lg hover:bg-muted transition-colors"
              >
                Change Password
              </button>
            ) : (
              <div className="space-y-3">
                <input
                  type="password"
                  placeholder="New Password"
                  value={passwords.new}
                  onChange={(e) =>
                    setPasswords({ ...passwords, new: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <input
                  type="password"
                  placeholder="Confirm New Password"
                  value={passwords.confirm}
                  onChange={(e) =>
                    setPasswords({ ...passwords, confirm: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                />

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setIsChangingPassword(false);
                      setPasswords({ new: "", confirm: "" });
                    }}
                    className="px-4 py-2 text-sm border border-border rounded-lg hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handlePasswordChange}
                    className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    Save
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
