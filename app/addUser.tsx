import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Alert,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "../config/firebaseConfig";
import { uploadToCloudinary } from "../config/cloudinary";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export default function AddUser() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localUri, setLocalUri] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: true,
    });
    if (!res.canceled) {
      setLocalUri(res.assets[0].uri);
    }
  };

  const onSave = async () => {
    const trimmedName = username.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName || !trimmedEmail || !password) {
      Alert.alert("Missing information", "Please enter all fields: Username / Email / Password!");
      return;
    }

    try {
      setUploading(true);

      const userQuery = query(collection(db, "users"), where("username", "==", trimmedName));
      const userSnap = await getDocs(userQuery);
      if (!userSnap.empty) {
        Alert.alert("Username exists", "Please use a different username!");
        setUploading(false);
        return;
      }

      const emailQuery = query(collection(db, "users"), where("email", "==", trimmedEmail));
      const emailSnap = await getDocs(emailQuery);
      if (!emailSnap.empty) {
        Alert.alert("Email exists", "Please use a different email!");
        setUploading(false);
        return;
      }

      let imageUrl = "";
      if (localUri) {
        imageUrl = await uploadToCloudinary(localUri);
      }

      await addDoc(collection(db, "users"), {
        username: trimmedName,
        email: trimmedEmail,
        password,
        image: imageUrl,
      });

      Alert.alert("Successful", "User added successfully!");
      router.back();
    } catch (err: any) {
      Alert.alert("Error", err?.message || "Unable to add user");
    } finally {
      setUploading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
        {localUri ? (
          <Image source={{ uri: localUri }} style={styles.preview} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imageText}>＋ Select Avatar</Text>
          </View>
        )}
      </TouchableOpacity>

      <TextInput style={styles.input} placeholder="Username" value={username} onChangeText={setUsername} />
      <TextInput
        style={styles.input}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={[styles.saveBtn, uploading && { opacity: 0.7 }]}
        onPress={onSave}
        disabled={uploading}
      >
        {uploading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <>
            <MaterialIcons name="save" size={20} color="#fff" />
            <Text style={styles.saveText}>Save Member</Text>
          </>
        )}
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f7f9fc",
    alignItems: "center",
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2d5a",
    marginBottom: 20,
  },
  imagePicker: {
    marginBottom: 20,
    alignItems: "center",
  },
  preview: {
    width: 200,
    height: 200,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#0055a5",
  },
  imagePlaceholder: {
    width: 200,
    height: 200,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#ccc",
    backgroundColor: "#e9eef7",
    justifyContent: "center",
    alignItems: "center",
  },
  imageText: {
    color: "#0055a5",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    marginBottom: 12,
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0055a5",
    paddingVertical: 14,
    borderRadius: 30,
    width: "100%",
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  saveText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 0.5,
    paddingLeft: 8,
  },
  backText: {
    color: "#5c6b8a",
    marginTop: 20,
    fontSize: 13,
  },
});
