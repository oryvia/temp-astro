import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView
} from 'react-native';

import FluidMotion from '../animations/FluidMotion'; // Verify your path to the engine

const AnimationPlayground = () => {
    // Structural state controls
    const [refreshKey, setRefreshKey] = useState(0);
    const [btnPressed, setBtnPressed] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);

    // Forces all stagger and pop animations to replay completely
    const triggerReset = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Top Control Deck */}
            <View style={styles.controlHeader}>
                <Text style={styles.title}>iOS Motion Sandbox</Text>
                <TouchableOpacity style={styles.refreshBtn} onPress={triggerReset}>
                    <Text style={styles.refreshText}>🔄 Replay Sequence</Text>
                </TouchableOpacity>
            </View>

            <ScrollView key={refreshKey} contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>

                {/* TRACK 1: MICRO-INTERACTIONS (Buttons / Toggles) */}
                <Text style={styles.sectionTitle}>1. Tactile Snappy Presets (`toggle` / `menu-reveal`)</Text>
                <View style={styles.row}>
                    <TouchableOpacity
                        activeOpacity={1}
                        onPressIn={() => setBtnPressed(true)}
                        onPressOut={() => setBtnPressed(false)}
                        style={styles.flexItem}
                    >
                        <FluidMotion variant="toggle" active={!btnPressed}>
                            <View style={[styles.testButton, btnPressed && styles.testButtonActive]}>
                                <Text style={styles.btnText}>Hold Me (Spring Scale)</Text>
                            </View>
                        </FluidMotion>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.flexItem}
                        onPress={() => setMenuOpen(!menuOpen)}
                    >
                        <View style={styles.testButtonSecondary}>
                            <Text style={styles.btnTextDark}>Trigger Drop Menu</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Animated Menu Drop Container */}
                {menuOpen && (
                    <FluidMotion variant="menu-reveal" style={styles.menuBox}>
                        <Text style={styles.menuItem}>✨ Option One</Text>
                        <Text style={styles.menuItem}>⚙️ Settings Configuration</Text>
                        <Text style={styles.menuItemTextDanger}>🚨 Delete Entry</Text>
                    </FluidMotion>
                )}


                {/* TRACK 2: PLAYFUL SPATIAL (Bento Layout Pops) */}
                <Text style={styles.sectionTitle}>2. Spatial Playful Presets (`bento-pop` with Step Delays)</Text>
                <View style={styles.bentoGrid}>
                    <FluidMotion variant="bento-pop" delay={0} style={styles.bentoLarge}>
                        <View style={[styles.card, { backgroundColor: '#5856D6' }]}>
                            <Text style={styles.cardTitleText}>Featured Block</Text>
                            <Text style={styles.cardSubText}>0ms Delay</Text>
                        </View>
                    </FluidMotion>

                    <View style={styles.bentoColumn}>
                        <FluidMotion variant="bento-pop" delay={60} style={styles.bentoSmall}>
                            <View style={[styles.card, { backgroundColor: '#34C759' }]}>
                                <Text style={styles.cardTitleText}>Metric A</Text>
                                <Text style={styles.cardSubText}>60ms Delay</Text>
                            </View>
                        </FluidMotion>

                        <FluidMotion variant="bento-pop" delay={120} style={styles.bentoSmall}>
                            <View style={[styles.card, { backgroundColor: '#FF9500' }]}>
                                <Text style={styles.cardTitleText}>Metric B</Text>
                                <Text style={styles.cardSubText}>120ms Delay</Text>
                            </View>
                        </FluidMotion>
                    </View>
                </View>


                {/* TRACK 3: SEQUENTIAL LISTS (Staggers) */}
                <Text style={styles.sectionTitle}>3. Linear Flow Cascades (`list-stagger`)</Text>
                <View style={styles.listStack}>
                    {[1, 2, 3, 4].map((item, index) => (
                        <FluidMotion key={item} variant="list-stagger" index={index}>
                            <View style={styles.listItemMock}>
                                <View style={styles.avatarMock} />
                                <View style={styles.listTextContainer}>
                                    <Text style={styles.listHeadText}>Stagger Row Item #{item}</Text>
                                    <Text style={styles.listBodyText}>Auto computed delay step: {index * 45}ms</Text>
                                </View>
                            </View>
                        </FluidMotion>
                    ))}
                </View>


                {/* TRACK 4: HEAVY MODALS / STRUCTURAL INTERACTIVES */}
                <Text style={styles.sectionTitle}>4. Heavy System Components (`screen-modal` Testing)</Text>
                <TouchableOpacity style={styles.modalTriggerBtn} onPress={() => setModalOpen(true)}>
                    <Text style={styles.btnTextText}>Launch Mock Screen Sheet</Text>
                </TouchableOpacity>

            </ScrollView>

            {/* Simulated Native Bottom Sheet Modal Overlay */}
            {modalOpen && (
                <View style={styles.modalOverlayContainer}>
                    <TouchableOpacity style={styles.modalDismissArea} onPress={() => setModalOpen(false)} />
                    <FluidMotion variant="screen-modal" style={styles.modalSheet}>
                        <View style={styles.modalHandle} />
                        <Text style={styles.modalTitle}>iOS Fluid Sheet</Text>
                        <Text style={styles.modalDescription}>
                            High mass structural canvas. This is calibrated to perfectly stop without snapping gaps or vibrating overshoots.
                        </Text>
                        <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setModalOpen(false)}>
                            <Text style={styles.btnText}>Dismiss Sheet</Text>
                        </TouchableOpacity>
                    </FluidMotion>
                </View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F2F2F7', paddingBottom: 90, },
    controlHeader: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#FFF',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5EA'
    },
    title: { fontSize: 20, fontWeight: '700', color: '#1C1C1E' },
    refreshBtn: { paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#007AFF', borderRadius: 8 },
    refreshText: { color: '#FFF', fontWeight: '600', fontSize: 13 },
    scrollBody: { padding: 20, paddingBottom: 60 },
    sectionTitle: { fontSize: 14, fontWeight: '600', color: '#8E8E93', textTransform: 'uppercase', marginBottom: 12, marginTop: 24 },
    row: { flexDirection: 'row', gap: 12 },
    flexItem: { flex: 1 },
    testButton: { height: 50, backgroundColor: '#007AFF', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    testButtonActive: { backgroundColor: '#0056B3' },
    testButtonSecondary: { height: 50, backgroundColor: '#E5E5EA', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    btnText: { color: '#FFF', fontWeight: '600' },
    btnTextDark: { color: '#1C1C1E', fontWeight: '600' },
    menuBox: { backgroundColor: '#FFF', borderRadius: 12, marginTop: 8, padding: 6, gap: 2, borderWidth: 1, borderColor: '#E5E5EA' },
    menuItem: { padding: 12, fontSize: 15, color: '#1C1C1E' },
    menuItemTextDanger: { padding: 12, fontSize: 15, color: '#FF3B30', fontWeight: '500' },
    bentoGrid: { flexDirection: 'row', gap: 12 },
    bentoLarge: { flex: 1.2, height: 140 },
    bentoColumn: { flex: 1, gap: 12 },
    bentoSmall: { height: 64 },
    card: { flex: 1, borderRadius: 16, padding: 16, justifyContent: 'flex-end' },
    cardTitleText: { color: '#FFF', fontWeight: '600', fontSize: 16 },
    cardSubText: { color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 2 },
    listStack: { gap: 10 },
    listItemMock: { flexDirection: 'row', padding: 12, backgroundColor: '#FFF', borderRadius: 14, alignItems: 'center', gap: 12 },
    avatarMock: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E5E5EA' },
    listTextContainer: { flex: 1 },
    listHeadText: { fontSize: 15, fontWeight: '600', color: '#1C1C1E' },
    listBodyText: { fontSize: 12, color: '#8E8E93', marginTop: 1 },
    modalTriggerBtn: { height: 54, backgroundColor: '#FFF', borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#E5E5EA' },
    btnTextText: { color: '#007AFF', fontWeight: '600' },
    modalOverlayContainer: { ...StyleSheet.absoluteFillObject, zIndex: 999 },
    modalDismissArea: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
    modalSheet: { backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40 },
    modalHandle: { width: 36, height: 5, backgroundColor: '#E5E5EA', borderRadius: 2.5, alignSelf: 'center', marginBottom: 16 },
    modalTitle: { fontSize: 22, fontWeight: '700', color: '#1C1C1E', marginBottom: 8 },
    modalDescription: { fontSize: 15, color: '#3A3A3C', lineHeight: 22, marginBottom: 24 },
    modalCloseBtn: { height: 50, backgroundColor: '#1C1C1E', borderRadius: 12, justifyContent: 'center', alignItems: 'center' }
});

export default AnimationPlayground;
