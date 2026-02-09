import mqtt from 'mqtt';
import { fetchWeatherFromApi } from './weatherService';

const MQTT_TOPIC = 'weather/pretoria/current';
const PUBLISH_INTERVAL_MS = 10000; // Publish every 10 seconds

/**
 * MQTT IoT Data Publisher
 * 
 * Simulates an IoT weather sensor that:
 * 1. Periodically fetches fresh weather data from the Open-Meteo API
 * 2. Publishes the data to an MQTT topic
 * 3. Clients subscribed to the topic receive real-time updates
 * 
 * This demonstrates the use of IoT communication data protocols (MQTT)
 * as required by the CSIR EOI specification.
 */
export function startMqttPublisher(brokerUrl: string): void {
  console.log(`[MQTT Publisher] Connecting to broker: ${brokerUrl}`);

  const client = mqtt.connect(brokerUrl, {
    clientId: `csir-weather-sensor-${Date.now()}`,
    reconnectPeriod: 5000,
    connectTimeout: 10000,
  });

  client.on('connect', () => {
    console.log(`[MQTT Publisher] Connected to MQTT broker`);
    console.log(`[MQTT Publisher] Publishing to topic: ${MQTT_TOPIC} every ${PUBLISH_INTERVAL_MS / 1000}s`);

    // Publish immediately on connect, then at intervals
    publishWeatherData(client);

    setInterval(() => {
      publishWeatherData(client);
    }, PUBLISH_INTERVAL_MS);
  });

  client.on('error', (err) => {
    console.error(`[MQTT Publisher] Error:`, err.message);
  });

  client.on('offline', () => {
    console.warn(`[MQTT Publisher] Disconnected from broker, will attempt reconnection...`);
  });

  client.on('reconnect', () => {
    console.log(`[MQTT Publisher] Attempting to reconnect...`);
  });
}

/**
 * Fetch weather data and publish to MQTT topic
 */
async function publishWeatherData(client: mqtt.MqttClient): Promise<void> {
  try {
    // Fetch fresh data from Open-Meteo (Pretoria / CSIR coordinates)
    const weatherData = await fetchWeatherFromApi(-25.75, 28.19);

    const message = {
      topic: MQTT_TOPIC,
      timestamp: new Date().toISOString(),
      sensorId: 'csir-pretoria-001',
      data: weatherData.current_weather,
      location: {
        latitude: weatherData.latitude,
        longitude: weatherData.longitude,
        name: 'Pretoria (CSIR)',
      },
    };

    client.publish(MQTT_TOPIC, JSON.stringify(message), { qos: 0 }, (err) => {
      if (err) {
        console.error(`[MQTT Publisher] Publish error:`, err);
      } else {
        console.log(`[MQTT Publisher] Published weather data at ${message.timestamp}`);
      }
    });
  } catch (err) {
    console.error(`[MQTT Publisher] Failed to fetch/publish:`, err);
  }
}
