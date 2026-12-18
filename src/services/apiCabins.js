import supabase from "./supabase";

// 1. SELECT
export async function getCabins() {
  const { data, error } = await supabase.from("Cabins").select("*");

  if (error) {
    console.error("Supabase error:", error);
    throw error;
  }

  return data;
}

// 2. DELETE
export async function deleteCabin(id) {
  const { error } = await supabase.from("Cabins").delete().eq("id", id);

  if (error) {
    console.error("Supabase error:", error);
    throw new Error("Error in deleting the cabin 😟");
  }
}

// 3. INSERT
export async function createCabin(newCabin, file) {
  // 001. Upload image file
  console.log("Cabin image: ", file);
  const fileName = `${Date.now()}-${file?.name}`; // 6332532-cabin-001.jpg

  const { error: storageApiError } = await supabase.storage
    .from("cabin-images")
    .upload(fileName, file); // Note: You upload the fileList and NOT just the file!

  if (storageApiError) {
    console.error("Supabase error:", storageApiError);
    throw new Error("Error in uploading the cabin image 😩");
  }

  // 002. Get url
  const { data: fileUrl } = supabase.storage
    .from("cabin-images")
    .getPublicUrl(fileName);

  // 003. Create cabin
  const { data, error } = await supabase
    .from("Cabins")
    .insert({ ...newCabin, image: fileUrl.publicUrl })
    .select()
    .single();

  if (error) {
    console.error("Supabase error:", error);
    throw new Error("Error in creating the cabin 😟");
  }

  return { fileUrl: fileUrl.publicUrl, ...data }; // return an object with fileUrl
}

// 4. UPDATE
export async function updateCapin(update, file = null, id) {
  // console.log(update, file);
  let url = null;
  let newImage = false;

  if (typeof file !== "string") {
    newImage = true;

    // 00. Create file path
    const fileName = `${Date.now()}-${file?.name}`;

    // 01. Upload to storage
    const { error: storageApiError } = await supabase.storage
      .from("cabin-images")
      .upload(fileName, file); // Note: file = {fileList:{0.file{..., name:...}}}

    if (storageApiError) {
      console.error("Supabase error:", storageApiError);
      throw new Error("Error in uploading the updated cabin image 😩");
    }

    // 02. Get public url
    const {
      data: { publicUrl },
    } = supabase.storage.from("cabin-images").getPublicUrl(fileName);

    url = publicUrl;
  }

  // 03. Update row
  const { data, error } = await supabase
    .from("Cabins")
    .update(newImage ? { ...update, image: url } : update)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Supabase error:", error);
    throw new Error("Error in updating the cabin 😟");
  }

  return data;
}

// 5. INSERT COPY
export async function createCabinCopy(cabinCopy) {
  const { data, error } = await supabase
    .from("Cabins")
    .insert(cabinCopy)
    .select()
    .single();

  if (error) {
    console.error("Supabase error:", error);
    throw new Error("Error in creating the cabin 😟");
  }

  return data;
}
