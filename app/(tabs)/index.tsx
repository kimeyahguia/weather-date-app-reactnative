import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect, useRef } from 'react';


// ── Palette ──────────────────────────────────────────────
const BURGUNDY   = '#2A080C';
const CRIMSON    = '#4A0E17';
const CRIMSON_BD = 'rgba(255,255,255,0.15)';
const CRIMSON_DK = 'rgba(61, 8, 16, 0.80)';
const GOLD       = '#D4AF37';
const GOLD_DIM   = '#8A6820';
const WHITE      = '#FFFFFF';
const MEDGRAY    = '#A3A3A3';
const WHITE_SOFT = 'rgba(255,255,255,0.65)';

function useRealTime() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const time = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const date = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return { time, date, now };
}

// ── Simulated dynamic weather (NO API) ──────────────────
// Gumagamit ng oras ng araw para sa base condition/temp (parang
// diurnal cycle ng Nasugbu, Batangas), tapos may konting random
// drift tuwing nag-update para "buhay" / dynamic ang datos.
function getConditionPool(hour) {
  if (hour >= 5 && hour < 11) {
    return { baseTemp: 27, baseHumidity: 70, baseWind: 10, pool: [
      { name: 'Sunny',         icon: 'sunny-outline' },
      { name: 'Partly Cloudy', icon: 'partly-sunny-outline' },
    ]};
  }
  if (hour >= 11 && hour < 15) {
    return { baseTemp: 33, baseHumidity: 60, baseWind: 13, pool: [
      { name: 'Sunny',        icon: 'sunny-outline' },
      { name: 'Hot & Humid',  icon: 'sunny-outline' },
    ]};
  }
  if (hour >= 15 && hour < 18) {
    return { baseTemp: 30, baseHumidity: 72, baseWind: 14, pool: [
      { name: 'Partly Cloudy', icon: 'partly-sunny-outline' },
      { name: 'Cloudy',        icon: 'cloud-outline' },
      { name: 'Light Rain',    icon: 'rainy-outline' },
    ]};
  }
  if (hour >= 18 && hour < 21) {
    return { baseTemp: 27, baseHumidity: 75, baseWind: 9, pool: [
      { name: 'Clear',         icon: 'moon-outline' },
      { name: 'Partly Cloudy', icon: 'cloudy-night-outline' },
    ]};
  }
  return { baseTemp: 25, baseHumidity: 78, baseWind: 7, pool: [
    { name: 'Clear Skies', icon: 'moon-outline' },
    { name: 'Cloudy',      icon: 'cloudy-night-outline' },
  ]};
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function rollWeather(hour) {
  const { baseTemp, baseHumidity, baseWind, pool } = getConditionPool(hour);
  const picked = pool[Math.floor(Math.random() * pool.length)];

  const isRain = picked.name.toLowerCase().includes('rain');

  const temp     = Math.round(baseTemp + randomBetween(-1.5, 1.5));
  const humidity = Math.round(
    (isRain ? baseHumidity + 10 : baseHumidity) + randomBetween(-5, 5)
  );
  const wind = Math.round(baseWind + randomBetween(-3, 4));

  return {
    temp: `${temp}°C`,
    condition: picked.name,
    icon: picked.icon,
    humidity: `${Math.min(95, Math.max(40, humidity))}%`,
    wind: `${Math.max(2, wind)} km/h`,
  };
}

function useSimulatedWeather(currentHour) {
  const [weather, setWeather] = useState(() => rollWeather(currentHour));

  useEffect(() => {
    const interval = setInterval(() => {
      setWeather(rollWeather(new Date().getHours()));
    }, 6000); // nagbabago kada 6 seconds — "dynamic" pero hindi pa overwhelming
    return () => clearInterval(interval);
  }, []);

  return weather;
}

export default function HomeScreen() {
  const { time, date, now } = useRealTime();
  const weather = useSimulatedWeather(now.getHours());

  const location  = 'NASUGBU BATANGAS, PH';
  const username  = 'SIR MAGS';

  return (
    <ThemedView style={styles.screen}>

      <View style={styles.centerWrapper}>

        {/* Location Pill */}
        <View style={styles.locationPill}>
          <Ionicons name="location-sharp" size={16} color={GOLD} />
          <ThemedText style={styles.locationText} numberOfLines={1}>{location}</ThemedText>
        </View>

        {/* Current Time Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="time-outline" size={18} color={GOLD} />
            <ThemedText style={styles.cardLabel}>CURRENT TIME</ThemedText>
          </View>
          <ThemedText style={styles.timeText} numberOfLines={1} adjustsFontSizeToFit>{time}</ThemedText>
          <View style={styles.dateRow}>
            <Ionicons name="calendar-outline" size={14} color={WHITE_SOFT} />
            <ThemedText style={styles.dateText} numberOfLines={1} adjustsFontSizeToFit>{date}</ThemedText>
          </View>
        </View>

        {/* Weather Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name={weather.icon} size={18} color={GOLD} />
            <ThemedText style={styles.cardLabel}>WEATHER UPDATES</ThemedText>
          </View>
          <ThemedText style={styles.tempText} numberOfLines={1}>{weather.temp}</ThemedText>
          <ThemedText style={styles.conditionText} numberOfLines={1}>{weather.condition}</ThemedText>
          <View style={styles.statBox}>
            <View style={styles.statItem}>
              <ThemedText style={styles.statLabel}>HUMIDITY</ThemedText>
              <ThemedText style={styles.statValue}>{weather.humidity}</ThemedText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ThemedText style={styles.statLabel}>WIND</ThemedText>
              <ThemedText style={styles.statValue}>{weather.wind}</ThemedText>
            </View>
          </View>
        </View>

        {/* User Card */}
        <View style={[styles.card, styles.userCard]}>
          <View style={styles.cardHeader}>
            <Ionicons name="logo-react" size={18} color={GOLD} />
            <ThemedText style={styles.cardLabel}>REACT NATIVE</ThemedText>
          </View>
          <ThemedText style={styles.usernameText} numberOfLines={1} adjustsFontSizeToFit>{username}</ThemedText>
        </View>

      </View>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <Ionicons name="logo-react" size={14} color={GOLD} />
        <ThemedText style={styles.bottomBarText} numberOfLines={1}>REACT NATIVE • LIVE MONITORS</ThemedText>
      </View>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BURGUNDY,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  centerWrapper: {
    flex: 1,
    justifyContent: 'center',
    gap: 16,
  },

  // ── Location Pill ───────────────────────────────────────
 locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: CRIMSON,
    borderWidth: 1,
    borderColor: CRIMSON_BD,
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingVertical: 13,
    gap: 7,
    marginTop: -20,        // dati -22, pinaangat pa ng konti
    marginBottom: 72,      // dati 10, dinagdagan para lumayo sa time card
  },
  locationText: {
    color: WHITE,
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 2.5,
  },

  // ── Cards ───────────────────────────────────────────────
  card: {
    backgroundColor: CRIMSON,
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: CRIMSON_BD,
    gap: 10,
    overflow: 'visible',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 4,
  },
  cardLabel: {
    color: GOLD,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2.5,
  },

  // ── Time Card ───────────────────────────────────────────
  timeText: {
    color: WHITE,
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: 2,
    includeFontPadding: false,
    lineHeight: 46,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  dateText: {
    color: WHITE_SOFT,
    fontSize: 15,
    flexShrink: 1,
  },

  // ── Weather Card ────────────────────────────────────────
  tempText: {
    color: WHITE,
    fontSize: 65,
    fontWeight: '900',
    includeFontPadding: false,
    lineHeight: 56,
  },
  conditionText: {
    color: WHITE_SOFT,
    fontSize: 15,
  },
  statBox: {
    flexDirection: 'row',
    backgroundColor: CRIMSON_DK,
    borderWidth: 1,
    borderColor: CRIMSON_BD,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    gap: 4,
  },
  statDivider: {
    width: 0.8,
    backgroundColor: CRIMSON_BD,
    marginVertical: 8,
  },
  statLabel: {
    color: WHITE,
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: '700',
  },
  statValue: {
    color: WHITE,
    fontSize: 20,
    fontWeight: '800',
    includeFontPadding: false,
  },

  // ── User Card ───────────────────────────────────────────
  userCard: {
   
  },
  usernameText: {
    color: WHITE,
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: 3,
    alignSelf: 'center',
    marginTop: 6,
    includeFontPadding: false,
  },

  // ── Bottom Bar ──────────────────────────────────────────
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingTop: 14,
    borderTopWidth: 0.3,
    borderTopColor: CRIMSON_BD,
  },
  bottomBarText: {
    color: WHITE,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },
});