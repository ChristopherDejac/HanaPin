import { useState, useRef, useEffect, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Platform,
  ScrollView,
} from "react-native";
import { colors, spacing, radii } from "../constants/theme";

const OTP_LENGTH = 4;
const RESEND_COOLDOWN = 30;

export default function VerifyOtpScreen({ navigation, route }) {
  const email = route?.params?.email || "your email";
  const maskedEmail = email.replace(/(?<=.)[^@](?=[^@]*?@)/g, "•");

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [verified, setVerified] = useState(false);
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN);
  const inputsRef = useRef([]);
  const timerRef = useRef(null);

  useEffect(() => {
    startCooldown();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startCooldown = () => {
    setCooldown(RESEND_COOLDOWN);
    timerRef.current = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleChange = useCallback((text, index) => {
    setError("");
    const digit = text.replace(/[^0-9]/g, "");
    if (digit.length > 1) {
      const digits = digit.split("").slice(0, OTP_LENGTH);
      const newOtp = [...Array(OTP_LENGTH).fill("")];
      digits.forEach((d, i) => {
        if (i < OTP_LENGTH) newOtp[i] = d;
      });
      setOtp(newOtp);
      const nextIndex = Math.min(digits.length, OTP_LENGTH - 1);
      inputsRef.current[nextIndex]?.focus();
      return;
    }
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);
    if (digit && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  }, [otp]);

  const handleKeyPress = useCallback((key, index) => {
    if (key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  }, [otp]);

  const handleResend = () => {
    if (cooldown > 0) return;
    setOtp(Array(OTP_LENGTH).fill(""));
    setError("");
    inputsRef.current[0]?.focus();
    startCooldown();
  };

  const handleVerify = () => {
    const code = otp.join("");
    if (code.length !== OTP_LENGTH) {
      setError("Please enter the complete verification code.");
      return;
    }
    setLoading(true);
    setError("");
    setTimeout(() => {
      setLoading(false);
      if (code === "1234") {
        setVerified(true);
      } else {
        setError("Invalid verification code. Please try again.");
        setOtp(Array(OTP_LENGTH).fill(""));
        inputsRef.current[0]?.focus();
      }
    }, 1500);
  };

  if (verified) {
    return (
      <ImageBackground
        source={{ uri: "https://images.unsplash.com/photo-1540202404-a2f29016b523?w=800" }}
        style={styles.bg}
      >
        <View style={styles.overlay} />
        <View style={styles.successContainer}>
          <View style={styles.card}>
            <Text style={styles.successIcon}>✓</Text>
            <Text style={styles.successTitle}>Verified!</Text>
            <Text style={styles.successSubtitle}>
              Your account has been successfully verified.
            </Text>
            <TouchableOpacity
              style={styles.signInBtn}
              activeOpacity={0.85}
              onPress={() => navigation.replace("MainTabs")}
            >
              <Text style={styles.signInText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    );
  }

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  return (
    <ImageBackground
      source={{ uri: "https://images.unsplash.com/photo-1540202404-a2f29016b523?w=800" }}
      style={styles.bg}
    >
      <View style={styles.overlay} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        {/* Brand */}
        <View style={styles.brand}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoIcon}>🌿</Text>
          </View>
          <Text style={styles.logoText}>HanaPin</Text>
          <Text style={styles.tagline}>Naturally Refined</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          {/* Back + Title */}
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Verify Email</Text>
            <View style={styles.backArrow} />
          </View>

          <Text style={styles.subtitle}>
            Enter the 4-digit code sent to
          </Text>
          <Text style={styles.maskedEmail}>{maskedEmail}</Text>

          {/* OTP Inputs */}
          <View style={styles.otpRow}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputsRef.current[index] = ref)}
                style={[styles.otpBox, digit ? styles.otpBoxFilled : null]}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                onKeyPress={({ nativeEvent }) =>
                  handleKeyPress(nativeEvent.key, index)
                }
                keyboardType="number-pad"
                maxLength={1}
                selectTextOnFocus
              />
            ))}
          </View>

          {/* Error */}
          {error ? (
            <Text style={styles.errorText}>❌ {error}</Text>
          ) : null}

          {/* Verify button */}
          <TouchableOpacity
            style={[styles.signInBtn, loading && styles.btnLoading]}
            activeOpacity={0.85}
            onPress={handleVerify}
            disabled={loading}
          >
            <Text style={styles.signInText}>
              {loading ? "Verifying..." : "Verify Account"}
            </Text>
          </TouchableOpacity>

          {/* Resend */}
          <View style={styles.resendRow}>
            {cooldown > 0 ? (
              <Text style={styles.cooldownText}>
                Resend code in {formatTime(cooldown)}
              </Text>
            ) : (
              <TouchableOpacity onPress={handleResend}>
                <Text style={styles.resendLink}>
                  Didn't receive the code?{" "}
                  <Text style={styles.resendBold}>Resend Code</Text>
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Security note */}
          <Text style={styles.securityNote}>
            For your security, this code will expire in 5 minutes.
          </Text>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          © 2026 HanaPin Resorts {"\n"}Naturally Refined
        </Text>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: "100%",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xxl,
  },
  brand: {
    alignItems: "center",
    marginBottom: spacing.xl,
    gap: 6,
  },
  logoBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  logoIcon: { fontSize: 28 },
  logoText: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 32,
    fontWeight: "700",
    color: colors.white,
    letterSpacing: 1,
  },
  tagline: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 14,
    fontStyle: "italic",
    color: "rgba(255,255,255,0.85)",
    letterSpacing: 1.5,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.xl,
    padding: spacing.lg,
    gap: spacing.md,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backArrow: {
    fontSize: 22,
    color: colors.text,
    width: 30,
  },
  title: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.subtitle,
    lineHeight: 20,
    marginTop: -8,
    textAlign: "center",
  },
  maskedEmail: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
    textAlign: "center",
    marginTop: -8,
  },
  otpRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  otpBox: {
    width: 58,
    height: 62,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.background,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
  },
  otpBoxFilled: {
    borderColor: colors.primary,
  },
  errorText: {
    fontSize: 13,
    color: colors.danger,
    textAlign: "center",
    lineHeight: 18,
  },
  signInBtn: {
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    height: 54,
    alignItems: "center",
    justifyContent: "center",
  },
  btnLoading: {
    opacity: 0.85,
  },
  signInText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
  resendRow: {
    alignItems: "center",
  },
  cooldownText: {
    fontSize: 13,
    color: colors.textMuted,
  },
  resendLink: {
    fontSize: 13,
    color: colors.subtitle,
  },
  resendBold: {
    fontWeight: "700",
    color: colors.accent,
  },
  securityNote: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: "center",
    lineHeight: 16,
  },
  footer: {
    textAlign: "center",
    fontSize: 11,
    color: "rgba(255,255,255,0.7)",
    marginTop: spacing.lg,
    lineHeight: 18,
  },
  successContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
  },
  successIcon: {
    fontSize: 48,
    textAlign: "center",
    color: colors.accent,
  },
  successTitle: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
    textAlign: "center",
  },
  successSubtitle: {
    fontSize: 14,
    color: colors.subtitle,
    textAlign: "center",
    lineHeight: 20,
  },
});
