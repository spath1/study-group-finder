"use client";

import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { GraduationCap, Mail, Lock, User, BookOpen, Plus, X, FileText, Upload } from "lucide-react";
import { profile } from "console";

export function SignUpForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [major, setMajor] = useState("");
  const [courseFields, setCourseFields] = useState<string[]>(['']);
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [bio, setBio] = useState("");
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [isProfessor, setIsProfessor] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  //List of valid professor emails
  const validProfessorEmails = [
    "jkhural@gmu.edu", // testing purposes
    "shvetha@gmu.edu",
    "iavramo2@gmu.edu",
    "kandrea@gmu.edu",
    "hmughal2@gmu.edu",
    "pideng@gmu.edu",
    "witani2@gmu.edu",
    "rpettit@gmu.edu",
    "krusselc@gmu.edu",
    "azaman6@gmu.edu",
    "yzhong@gmu.edu",
  ];

  const addCourseField = () => {
    setCourseFields([...courseFields, '']);
  };

  const removeCourseField = (index: number) => {
    const newFields = courseFields.filter((_, i) => i !== index);
    setCourseFields(newFields);
  };

  const handleProfilePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProfilePicture(file);
  };

  const removeProfilePicture = () => {
    setProfilePicture(null);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    setError(null);

    // Validate GMU email
    if (!email.endsWith("@gmu.edu")) {
      setError("Email must be a valid GMU email (ex: student@gmu.edu)");
      return;
    }

    // Check if email is in professor list
    if (validProfessorEmails.includes(email)) {
      setIsProfessor(true);
    }

    // Courses should be at least 1
    if (courseFields.length === 0 || courseFields.some(course => course.trim() === '')) {
      setError("Please enter at least one valid course");
      return;
    }

    if (password !== repeatPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/protected`,
          data: {
            fullName,
            major,
            currentCourses: courseFields,
            bio,
            isProfessor,
            profilePicture: null,  // Temporary
          }
        },
      });
      if (error) throw error;

      // Sign in to authenticate
      const { data: sessionData, error: sessionError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (sessionError) throw sessionError;

      //let profilePictureUrl: string | null = null; // default to null if no file
      //let filePath: string | null = null;
      let publicUrl: string | null = null;

      // Creating public link for profile picture and storing in Supabase bucket 
      if (profilePicture) {
        const fileExt = profilePicture.name.split(".").pop();
        const fileName = `${Date.now()}.${fileExt}`;
        //filePath = `profile-pictures/${fileName}`;
        const filePath = fileName;

        // Upload the file to the "profile-picture" bucket in Supabase Storage 
        const { data, error: uploadError } = await supabase
          .storage
          .from("profile-picture")
          .upload(filePath, profilePicture);

        if (uploadError) {
          console.error("Upload failed:", uploadError);
          setError("Failed to upload profile picture: " + uploadError.message);
          setIsLoading(false);
          return;
        }
        console.log("Upload successful:", data);

        // Get public URL
        const { data: publicUrlData } = supabase
          .storage
          .from("profile-picture")
          .getPublicUrl(filePath);

        publicUrl = publicUrlData.publicUrl;


        /*profilePictureUrl = supabase
          .storage
          .from("profile-picture")
          .getPublicUrl(fileName)
          .data.publicUrl;*/
      }
      // Update user metadata with profile picture URL
      await supabase.auth.updateUser({
        data: {
          profilePicture: publicUrl || null, // Store the public URL or null if no picture
        },
      });

      /*const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/protected`,
          data: {
            fullName,
            major,
            currentCourses: courseFields,
            bio,
            isProfessor,
            profilePicture: publicUrl || null, 
          }
        },
      });
      if (error) throw error;*/
      router.push("/auth/sign-up-success");
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-primary-10"
      style={{ fontFamily: 'Inter, system-ui, sans-serif' }} {...props}>
      <div className="w-full max-w-md">

        {/* Logo and Page title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4 shadow-lg">
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">Sign Up</h1>
          <p className="text-muted-foreground">Join the study community</p>
        </div>

        {/* Sign Up Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-border">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Sign Up</h2>

          <form onSubmit={handleSignUp} className="space-y-5 mb-4">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                University Email *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@gmu.edu"
                  className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
              </div>
            </div>

            {/* Major Field */}
            <div>
              <label htmlFor="major" className="block text-sm font-medium text-foreground mb-2">
                Major *
              </label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />                <input
                  id="major"
                  type="text"
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  placeholder="Computer Science"
                  className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
              </div>
            </div>

            {/* Current Courses Field */}
            <div>
              <label htmlFor="currentCourses" className="block text-sm font-medium text-foreground mb-2">
                Current Courses *
              </label>
              <p className="text-xs text-muted-foreground mb-3">[Subject Code] [Course Number]</p>
              <div className="space-y-3">
                {courseFields.map((course, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={course}
                      onChange={(e) => {
                        const newFields = [...courseFields];
                        newFields[index] = e.target.value;
                        setCourseFields(newFields);
                      }}
                      placeholder="ex: CS 321"
                      className="flex-1 px-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                    {courseFields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeCourseField(index)}
                        className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addCourseField}
                  className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Add Course
                </button>
              </div>


            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
              </div>
            </div>

            {/* Repeat Password Field */}
            <div>
              <label htmlFor="repeatPassword" className="block text-sm font-medium text-foreground mb-2">
                Repeat Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="repeatPassword"
                  type="password"
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
              </div>
            </div>

            {/* Bio Field */}
            <div>
              <label htmlFor="bio" className="block text-sm font-medium text-foreground mb-2">
                Bio *
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <textarea
                  id="bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                  rows={4}
                  required
                />
              </div>
            </div>

            {/* Profile Picture Upload (Optional) */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Profile Picture (Optional)
              </label>

              {!profilePicture ? (
                <label
                  htmlFor="profile-picture-upload"
                  className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl p-6 cursor-pointer hover:border-primary/50 transition-colors"
                >
                  <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                  <span className="text-sm text-foreground mb-1">
                    <span className="text-primary font-medium">Click to upload</span> or drag and drop
                  </span>
                  <input
                    type="file"
                    id="profile-picture-upload"
                    className="hidden"
                    accept="image/*"
                    onChange={handleProfilePictureChange}
                  />
                </label>
              ) : (
                <button
                  type="button"
                  onClick={removeProfilePicture}
                  className="w-full border-2 border-dashed border-primary rounded-xl p-6 text-center hover:bg-primary/10 transition-colors"
                >
                  File uploaded, click here to remove
                </button>
              )}
            </div>

            {/* Error Message */}
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 rounded-xl shadow-md transition-colors ${isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
            >
              {isLoading ? "Signing Up..." : "Sign Up"}
            </button>

          </form>

          {/* Log In Link */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-primary hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
