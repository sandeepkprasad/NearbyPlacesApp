class LocationRepository {
  fun getNearbyPlaces(lat: Double, lng: Double): List<Place> {
    return listOf(
      Place("1", "Cafe", lat + 0.001, lng + 0.001, 0.5)
    )
  }
}
