import { useEffect, useRef, useState, useCallback } from 'react';
import mqtt from 'mqtt';
import type { MqttClient } from 'mqtt';
import type { MqttStatus, OpenMeteoResponse, MqttWeatherMessage } from '../types/weather';

const MQTT_BROKER_URL = 'ws://localhost:9001';
const MQTT_TOPIC = 'weather/pretoria/current';

interface UseMqttOptions {
  enabled: boolean;
  onMessage: (data: OpenMeteoResponse) => void;
}

interface UseMqttReturn {
  status: MqttStatus;
}

export function useMqtt({ enabled, onMessage }: UseMqttOptions): UseMqttReturn {
  const [status, setStatus] = useState<MqttStatus>('disconnected');
  const clientRef = useRef<MqttClient | null>(null);
  const onMessageRef = useRef(onMessage);

  // Keep callback ref current
  onMessageRef.current = onMessage;

  const disconnect = useCallback(() => {
    if (clientRef.current) {
      clientRef.current.end(true);
      clientRef.current = null;
    }
    setStatus('disconnected');
  }, []);

  useEffect(() => {
    if (!enabled) {
      disconnect();
      return;
    }

    setStatus('connecting');

    const client = mqtt.connect(MQTT_BROKER_URL, {
      clientId: `csir-dashboard-${Date.now()}`,
      reconnectPeriod: 5000,
      connectTimeout: 10000,
    });

    clientRef.current = client;

    client.on('connect', () => {
      setStatus('connected');
      client.subscribe(MQTT_TOPIC, { qos: 0 }, (err) => {
        if (err) {
          console.error('MQTT subscribe error:', err);
          setStatus('error');
        }
      });
    });

    client.on('message', (_topic: string, payload: Buffer) => {
      try {
        const message: MqttWeatherMessage = JSON.parse(payload.toString());
        if (message.data) {
          // Reconstruct a full OpenMeteoResponse from the MQTT message
          const weatherData: OpenMeteoResponse = {
            latitude: message.location.latitude,
            longitude: message.location.longitude,
            generationtime_ms: 0,
            utc_offset_seconds: 7200,
            timezone: 'Africa/Johannesburg',
            timezone_abbreviation: 'SAST',
            elevation: 1330,
            current_weather: message.data,
            current_weather_units: {
              time: 'iso8601',
              interval: 'seconds',
              temperature: '°C',
              windspeed: 'km/h',
              winddirection: '°',
              is_day: '',
              weathercode: 'wmo code',
            },
          };
          onMessageRef.current(weatherData);
        }
      } catch (err) {
        console.error('MQTT message parse error:', err);
      }
    });

    client.on('error', (err) => {
      console.error('MQTT error:', err);
      setStatus('error');
    });

    client.on('offline', () => {
      setStatus('disconnected');
    });

    client.on('reconnect', () => {
      setStatus('connecting');
    });

    return () => {
      disconnect();
    };
  }, [enabled, disconnect]);

  return { status };
}
