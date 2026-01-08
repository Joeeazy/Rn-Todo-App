import { createSettingsStyles } from '@/assets/styles/settings.styles';
import useTheme from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, View } from 'react-native';

const ProgressStats = () => {
      const {colors} = useTheme();
    const settingsStyles = createSettingsStyles(colors);

  return (
        <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
            <Text style={settingsStyles.sectionTitle}>Progress Stats Component</Text>

            <View style={settingsStyles.statsContainer}>
                {/* Total Todos */}
                <LinearGradient colors={colors.gradients.background} style={[settingsStyles.statCard, { borderLeftColor: colors.primary }]}>
                    <View style={settingsStyles.statIconContainer}>
                        <LinearGradient colors={colors.gradients.primary} style={settingsStyles.statIcon}>
                            <Ionicons name='list' size={24} color="#fff"  />
                        </LinearGradient>
                    </View>

                    <View>
                    <Text style={settingsStyles.statNumber}>4</Text>
                    <Text style={settingsStyles.statLabel}>Total Todos</Text>
                </View>
                </LinearGradient>


                {/* Total Todos */}
                <LinearGradient colors={colors.gradients.background} style={[settingsStyles.statCard, { borderLeftColor: colors.success }]}>
                    <View style={settingsStyles.statIconContainer}>
                        <LinearGradient colors={colors.gradients.primary} style={settingsStyles.statIcon}>
                            <Ionicons name='list' size={24} color="#fff"  />
                        </LinearGradient>
                    </View>

                    <View>
                    <Text style={settingsStyles.statNumber}>2</Text>
                    <Text style={settingsStyles.statLabel}>Total Completed</Text>
                </View>
                </LinearGradient>



                {/* Total Todos */}
                <LinearGradient colors={colors.gradients.background} style={[settingsStyles.statCard, { borderLeftColor: colors.warning }]}>
                    <View style={settingsStyles.statIconContainer}>
                        <LinearGradient colors={colors.gradients.primary} style={settingsStyles.statIcon}>
                            <Ionicons name='list' size={24} color="#fff"  />
                        </LinearGradient>
                    </View>

                    <View>
                    <Text style={settingsStyles.statNumber}>2</Text>
                    <Text style={settingsStyles.statLabel}>Active Todos</Text>
                </View>
                </LinearGradient>
            </View>
        </LinearGradient>
  )
}

export default ProgressStats