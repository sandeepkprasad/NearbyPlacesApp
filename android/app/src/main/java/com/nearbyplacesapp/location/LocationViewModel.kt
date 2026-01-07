class LocationViewModel(
  private val repo: LocationRepository
) : ViewModel() {

  val placesLiveData = MutableLiveData<List<Place>>()

  fun loadPlaces(lat: Double, lng: Double) {
    placesLiveData.postValue(repo.getNearbyPlaces(lat, lng))
  }
}
