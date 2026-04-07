#include <WiFi.h>
#include <Wire.h>
#include "MAX30105.h"
#include "heartRate.h"
#include <Firebase_ESP_Client.h>
#include "addons/TokenHelper.h"
#include "addons/RTDBHelper.h"
// ✅ WiFi Credentials
#define WIFI_SSID "Redmi 9A"
#define WIFI_PASSWORD "23456789"

// ✅ Firebase Credentials
#define API_KEY "AIzaSyDAcxUVOPPuFVGBQr-P6CQ7_lqoEZyIEXw"
#define DATABASE_URL "https://swasthya-tracker-default-rtdb.asia-southeast1.firebasedatabase.app/"

// ✅ ECG (LDR) pin
#define LDR_PIN 34

// Firebase and sensor objects
FirebaseData fbdo;
FirebaseAuth auth;
FirebaseConfig config;
MAX30105 particleSensor;

const byte RATE_SIZE = 4;
byte rates[RATE_SIZE];
byte rateSpot = 0;
long lastBeat = 0;
float beatsPerMinute;
int beatAvg;
bool signupOK = false;

void setup() {
  Serial.begin(115200);

  // ✅ Connect to Wi-Fi
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  Serial.print("Connecting to Wi-Fi");
  while (WiFi.status() != WL_CONNECTED) {
    Serial.print(".");
    delay(300);
  }
  Serial.println("\n✅ Wi-Fi Connected");

  // ✅ I2C for MAX30102
  Wire.begin(21, 22);
  if (!particleSensor.begin(Wire, I2C_SPEED_STANDARD)) {
    Serial.println("❌ MAX30102 not found. Check wiring.");
    while (true);
  }

  particleSensor.setup(60, 4, 2, 100, 411, 16384);
  particleSensor.setPulseAmplitudeRed(0x0A);
  particleSensor.setPulseAmplitudeIR(0x0A);

  // ✅ Firebase setup
  config.api_key = API_KEY;
  config.database_url = DATABASE_URL;
  auth.user.email = "dummy@example.com";
  auth.user.password = "12345678";

  // ✅ Fix: Token status callback function
  //config.token_status_callback = tokenStatusCallback;

  // ✅ Anonymous signup
  if (Firebase.signUp(&config, &auth, "", "")) {
    Serial.println("✅ Firebase SignUp OK");
    signupOK = true;
  } else {
    Serial.printf("❌ SignUp Failed: %s\n", config.signer.signupError.message.c_str());
  }

  Firebase.begin(&config, &auth);
  Firebase.reconnectWiFi(true);
}

void loop() {
  if (!signupOK || !Firebase.ready()) return;
  int ecg = analogRead(LDR_PIN);  // ECG analog read
  long irValue = particleSensor.getIR();  // IR reading for pulse detection

  bool beatDetected = checkForBeat(irValue);
  if (beatDetected) {
    long delta = millis() - lastBeat;
    lastBeat = millis();

    beatsPerMinute = 60 / (delta / 1000.0);
    if (beatsPerMinute > 20 && beatsPerMinute < 255) {
      rates[rateSpot++] = (byte)beatsPerMinute;
      rateSpot %= RATE_SIZE;

      beatAvg = 0;
      for (byte i = 0; i < RATE_SIZE; i++) beatAvg += rates[i];
      beatAvg /= RATE_SIZE;
    }
  }

  Serial.printf("❤ BPM: %d | 🧠 ECG: %d\n", beatAvg, ecg);

  // ✅ Create and push JSON
  FirebaseJson json;
  json.set("heartRate", beatAvg);
  json.set("ecg", ecg);

  if (Firebase.RTDB.pushJSON(&fbdo, "/sensorData", &json)) {
    Serial.println("✅ Data pushed to /sensorData");
  } else {
    Serial.printf("❌ Firebase Error: %s\n", fbdo.errorReason().c_str());
  }

  delay(1000);
}

// ✅ Token status debug callback
//void tokenStatusCallback(TokenInfo info) {
  //Serial.printf("🔁 Token Info: type = %s, status = %s\n",
    //            getTokenType(info).c_str(),
      //          getTokenStatus(info).c_str());
//}