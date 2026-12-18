import supabase from "./supabase";

export async function signup({ fullName, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
        avatar: "",
      },
    }, // Note: You can pass an object of options to pass/include further data about the user.
  });

  if (error) {
    throw Error(error.message);
  }

  return data;
}

export async function login({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw Error("Your password and email are incorrect!");
  }

  return data;
}

export async function getUser() {
  // 01. Check the current session
  const { data: session } = await supabase.auth.getSession();

  if (!session.session) return null;

  // return data.session;

  // 02. Get the current user
  const { data, error } = await supabase.auth.getUser();

  if (error) {
    throw Error(error.message);
  }

  return data?.user;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

export async function updateCurrentUser({ fullName, password, avatar }) {
  // 01. Update password OR fullName
  let updateData = {};

  if (password) updateData = { password };
  // if (password) updateData.password =  password ; // 👈 this works too

  if (fullName) updateData = { data: { fullName } };
  // if (fullName) updateData.data = { fullName }; // 👈 this works too

  const { data, error } = await supabase.auth.updateUser(updateData);

  if (error) {
    throw Error(error.message);
  }

  // 02. Update avatar image
  if (!avatar) return data;

  const fileName = `avatar-${data?.user?.id}-${Math.random()}`;

  const { data: uploadData, error: storageErr } = await supabase.storage
    .from("avatars")
    .upload(fileName, avatar, { upsert: true }); // Note: When `upsert` is set to true, the file is overwritten if it exists. When set to false, an error is thrown if the object already exists. Defaults to false.

  if (storageErr) {
    throw Error(storageErr.message);
  }

  // 03. Get public URL
  const {
    data: { publicUrl },
  } = supabase.storage.from("avatars").getPublicUrl(uploadData.path);

  // 04. Update avatar in Supabase Auth user metadata
  const { data: updatedUser, error: updateError } =
    await supabase.auth.updateUser({
      data: {
        avatar: publicUrl,
      },
    });

  if (updateError) {
    throw Error(updateError.message);
  }

  return updatedUser;
}
