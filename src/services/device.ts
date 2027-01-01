import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

type PhotoResult =
  | {
      type: 'selected';
      uri: string;
    }
  | {
      type: 'cancelled';
    }
  | {
      type: 'denied';
      blocked: boolean;
    };

type LocationResult =
  | {
      type: 'success';
      lat: number;
      lng: number;
    }
  | {
      type: 'denied';
      blocked: boolean;
    }
  | {
      type: 'unavailable';
    };

const photoOptions: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.7,
};

export async function chooseProfilePhoto(): Promise<PhotoResult> {
  const result =
    await ImagePicker.launchImageLibraryAsync(
      photoOptions
    );

  if (result.canceled || !result.assets[0]) {
    return { type: 'cancelled' };
  }

  return {
    type: 'selected',
    uri: result.assets[0].uri,
  };
}

export async function takeProfilePhoto(): Promise<PhotoResult> {
  const permission =
    await ImagePicker.requestCameraPermissionsAsync();

  if (!permission.granted) {
    return {
      type: 'denied',
      blocked: !permission.canAskAgain,
    };
  }

  const result =
    await ImagePicker.launchCameraAsync(
      photoOptions
    );

  if (result.canceled || !result.assets[0]) {
    return { type: 'cancelled' };
  }

  return {
    type: 'selected',
    uri: result.assets[0].uri,
  };
}

export async function getCurrentCoordinates(): Promise<LocationResult> {
  const permission =
    await Location.requestForegroundPermissionsAsync();

  if (!permission.granted) {
    return {
      type: 'denied',
      blocked: !permission.canAskAgain,
    };
  }

  const enabled =
    await Location.hasServicesEnabledAsync();

  if (!enabled) {
    return { type: 'unavailable' };
  }

  const location =
    await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

  return {
    type: 'success',
    lat: location.coords.latitude,
    lng: location.coords.longitude,
  };
}