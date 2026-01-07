package com.nearbyplacesapp.bridge

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.location.LocationManager
import androidx.core.content.ContextCompat
import com.facebook.react.bridge.*

class LocationModule(
  reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String = "LocationModule"

  @ReactMethod
  fun getNearbyPlaces(promise: Promise) {
    try {
      val context = reactApplicationContext

      val hasPermission =
        ContextCompat.checkSelfPermission(
          context,
          Manifest.permission.ACCESS_FINE_LOCATION
        ) == PackageManager.PERMISSION_GRANTED

      if (!hasPermission) {
        promise.reject("PERMISSION_DENIED", "Location permission not granted")
        return
      }

      val locationManager =
        context.getSystemService(Context.LOCATION_SERVICE) as LocationManager

      if (!locationManager.isProviderEnabled(LocationManager.GPS_PROVIDER)) {
        promise.reject("LOCATION_DISABLED", "Location services are turned off")
        return
      }

      val places = Arguments.createArray()

      val place = Arguments.createMap().apply {
        putString("id", "1")
        putString("name", "Coffee Shop")
        putDouble("lat", 28.6139)
        putDouble("lng", 77.2090)
        putDouble("distance", 0.5)
      }

      places.pushMap(place)
      promise.resolve(places)

    } catch (e: Exception) {
      promise.reject("UNKNOWN_ERROR", e.message)
    }
  }
}
