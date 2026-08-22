import React, { useState } from 'react';
import { 
  X, 
  Cpu, 
  Plus, 
  ShieldCheck, 
  Radio, 
  BatteryCharging, 
  Trash2, 
  RefreshCw, 
  Sparkles, 
  Copy, 
  Check, 
  Droplets
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useFarm } from '../../context/FarmContext';
import { SensorDevice } from '../../types/database';

export const SensorPairingModal: React.FC = () => {
  const { t } = useLanguage();
  const { 
    isPairingModalOpen, 
    setIsPairingModalOpen, 
    pairingCode, 
    setPairingCode, 
    pairedSensors, 
    pairNewSensor, 
    removeSensor,
    activeSensorId,
    setActiveSensorId
  } = useFarm();

  const [inputCode, setInputCode] = useState(pairingCode);
  const [copied, setCopied] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [pingingSensorId, setPingingSensorId] = useState<string | null>(null);

  const [newSensorData, setNewSensorData] = useState({
    sensor_name: 'East Plot Probe',
    sensor_id: `PROBE-0${pairedSensors.length + 1}`,
    zone_name: 'Zone 1 - Main Field',
    depth_cm: 25,
  });

  if (!isPairingModalOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(pairingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode.trim()) {
      setPairingCode(inputCode.trim().toUpperCase());
    }
  };

  const handleGenerateNewCode = () => {
    const randomCode = `AGRO-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setInputCode(randomCode);
    setPairingCode(randomCode);
  };

  const handleAddSensorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSensor: SensorDevice = {
      id: `sensor-${Date.now()}`,
      sensor_id: newSensorData.sensor_id.toUpperCase(),
      sensor_name: newSensorData.sensor_name,
      pairing_code: pairingCode,
      zone_name: newSensorData.zone_name,
      depth_cm: Number(newSensorData.depth_cm),
      status: 'online',
      battery_level: 95,
      signal_strength: -64,
      last_ping: 'Just now',
      readings: {
        moisture: Math.round(32 + Math.random() * 20),
        nitrogen: Math.round(45 + Math.random() * 15),
        phosphorus: Math.round(28 + Math.random() * 10),
        potassium: Math.round(160 + Math.random() * 30),
        ph: Number((6.5 + Math.random() * 0.4).toFixed(1)),
        soil_temp: Number((24 + Math.random() * 3).toFixed(1)),
        ambient_temp: 31,
        ec: 1.1,
      },
    };

    pairNewSensor(newSensor);
    setShowAddForm(false);
  };

  const handlePingTest = (sensorId: string) => {
    setPingingSensorId(sensorId);
    setTimeout(() => {
      setPingingSensorId(null);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-900/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-6">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-800 via-teal-900 to-agri-950 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-teal-300" />
            </div>
            <div>
              <h3 className="text-lg font-bold">{t('sensor_pairing_title')}</h3>
              <p className="text-xs text-teal-100">{t('sensor_pairing_desc')}</p>
            </div>
          </div>
          <button
            onClick={() => setIsPairingModalOpen(false)}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Unique Pairing Code Banner */}
          <div className="bg-teal-50 border border-teal-200 rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="block text-[11px] font-extrabold uppercase text-teal-900 tracking-wider">
                  {t('unique_pairing_code')} (Farm Master Key)
                </span>
                <p className="text-xs text-teal-800">
                  All moisture and NPK sensor probes on your land connect through this single unique code.
                </p>
              </div>

              <button
                type="button"
                onClick={handleGenerateNewCode}
                className="text-[11px] font-bold text-teal-900 hover:text-teal-950 underline flex items-center space-x-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                <span>Generate New</span>
              </button>
            </div>

            <form onSubmit={handleApplyCode} className="flex items-center space-x-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                  placeholder={t('enter_code_placeholder')}
                  className="w-full px-4 py-3 rounded-xl border border-teal-300 bg-white font-mono text-sm sm:text-base font-black tracking-wider uppercase text-stone-900 focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              <button
                type="button"
                onClick={handleCopyCode}
                className="p-3 bg-white hover:bg-teal-100/50 border border-teal-300 text-teal-900 rounded-xl transition-colors shadow-sm"
                title="Copy Code"
              >
                {copied ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5 text-teal-700" />}
              </button>

              <button
                type="submit"
                className="px-5 py-3 bg-teal-800 hover:bg-teal-900 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-teal-800/20 transition-all flex-shrink-0"
              >
                {t('switch_code_btn')}
              </button>
            </form>

            <div className="text-[11px] text-teal-950 font-bold flex items-center space-x-1.5 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{t('isolated_security_note')}</span>
            </div>
          </div>

          {/* Connected Probes List Header */}
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-extrabold text-stone-900 flex items-center space-x-2">
              <Radio className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span>{t('active_sensors_count', { count: pairedSensors.length })}</span>
            </h4>

            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-3.5 py-1.5 rounded-xl bg-agri-700 hover:bg-agri-800 text-white text-xs font-bold shadow-sm transition-all flex items-center space-x-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t('add_new_probe')}</span>
            </button>
          </div>

          {/* Add New Sensor Inline Form */}
          {showAddForm && (
            <form onSubmit={handleAddSensorSubmit} className="bg-stone-50 p-4 sm:p-5 rounded-2xl border border-stone-200 space-y-4 animate-in fade-in">
              <h5 className="font-extrabold text-xs text-stone-900 uppercase tracking-wider">
                Pair New Sensor Probe to Code: <span className="font-mono text-teal-700">{pairingCode}</span>
              </h5>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">{t('probe_name')}</label>
                  <input
                    type="text"
                    required
                    value={newSensorData.sensor_name}
                    onChange={(e) => setNewSensorData({ ...newSensorData, sensor_name: e.target.value })}
                    placeholder="e.g. South Greenhouse Probe"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-semibold outline-none focus:ring-2 focus:ring-agri-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">{t('probe_id')}</label>
                  <input
                    type="text"
                    required
                    value={newSensorData.sensor_id}
                    onChange={(e) => setNewSensorData({ ...newSensorData, sensor_id: e.target.value })}
                    placeholder="e.g. PROBE-03"
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-semibold outline-none focus:ring-2 focus:ring-agri-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">{t('probe_zone')}</label>
                  <select
                    value={newSensorData.zone_name}
                    onChange={(e) => setNewSensorData({ ...newSensorData, zone_name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-semibold outline-none bg-white"
                  >
                    <option value="Zone 1 - Main Field">Zone 1 - Main Crop Field</option>
                    <option value="Zone 2 - Drip Vegetable Patch">Zone 2 - Drip Vegetable Patch</option>
                    <option value="Zone 3 - Nursery / Polyhouse">Zone 3 - Nursery / Polyhouse</option>
                    <option value="Zone 4 - Fruit Orchard">Zone 4 - Fruit Orchard</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">{t('depth_root')} (cm)</label>
                  <select
                    value={newSensorData.depth_cm}
                    onChange={(e) => setNewSensorData({ ...newSensorData, depth_cm: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-semibold outline-none bg-white"
                  >
                    <option value={15}>15 cm (Surface / Vegetables)</option>
                    <option value={25}>25 cm (Active Root Zone)</option>
                    <option value={45}>45 cm (Deep Root / Sugarcane)</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-2 rounded-xl border border-stone-300 text-xs font-bold text-stone-600 hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-agri-700 hover:bg-agri-800 text-white text-xs font-bold shadow-md shadow-agri-700/20"
                >
                  Confirm & Link to Code
                </button>
              </div>
            </form>
          )}

          {/* Probes Cards Grid */}
          <div className="space-y-3">
            {pairedSensors.map((sensor) => {
              const isSelected = activeSensorId === sensor.sensor_id;
              const isPinging = pingingSensorId === sensor.sensor_id;

              return (
                <div
                  key={sensor.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-emerald-50/70 border-emerald-300 shadow-sm ring-2 ring-emerald-500/20'
                      : 'bg-white border-stone-200 hover:border-stone-300 shadow-sm'
                  }`}
                >
                  
                  {/* Left: Sensor details */}
                  <div className="flex items-start space-x-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      isSelected ? 'bg-emerald-600 text-white' : 'bg-stone-100 text-stone-700'
                    }`}>
                      <Droplets className="w-5 h-5" />
                    </div>

                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-extrabold text-sm text-stone-900">{sensor.sensor_name}</span>
                        <span className="font-mono text-[11px] font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-md">
                          {sensor.sensor_id}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-stone-500 font-semibold">
                        <span>{sensor.zone_name}</span>
                        <span>•</span>
                        <span>Depth: {sensor.depth_cm}cm</span>
                        <span>•</span>
                        <span className="text-emerald-700 font-bold">{sensor.readings.moisture}% Moisture</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Telemetry & Actions */}
                  <div className="flex items-center space-x-2.5 self-end sm:self-auto">
                    
                    {/* Status & Signal */}
                    <div className="flex items-center space-x-2 bg-stone-50 px-2.5 py-1.5 rounded-xl border border-stone-200 text-xs font-bold text-stone-700">
                      <BatteryCharging className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{sensor.battery_level}%</span>
                      <span className="text-stone-300">|</span>
                      <Radio className="w-3.5 h-3.5 text-sky-600" />
                      <span>{sensor.signal_strength} dBm</span>
                    </div>

                    {/* Ping Test Button */}
                    <button
                      onClick={() => handlePingTest(sensor.sensor_id)}
                      className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                        isPinging
                          ? 'bg-emerald-600 text-white border-emerald-600 animate-pulse'
                          : 'bg-white hover:bg-stone-100 border-stone-200 text-stone-700'
                      }`}
                      title={t('test_ping_btn')}
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isPinging ? 'animate-spin' : ''}`} />
                    </button>

                    {/* Select active sensor */}
                    <button
                      onClick={() => {
                        setActiveSensorId(sensor.sensor_id);
                        setIsPairingModalOpen(false);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        isSelected
                          ? 'bg-emerald-700 text-white shadow-sm'
                          : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                      }`}
                    >
                      {isSelected ? 'Active Sensor' : 'Select'}
                    </button>

                    {/* Remove sensor button if more than 1 probe exists */}
                    {pairedSensors.length > 1 && (
                      <button
                        onClick={() => removeSensor(sensor.id)}
                        className="p-2 rounded-xl text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title={t('delete_probe')}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}

                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-200 bg-stone-50 flex items-center justify-between">
          <span className="text-xs font-bold text-stone-600">
            {pairedSensors.length} sensors united under Code <span className="font-mono text-teal-800">{pairingCode}</span>
          </span>

          <button
            onClick={() => setIsPairingModalOpen(false)}
            className="px-5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs"
          >
            {t('close')}
          </button>
        </div>

      </div>
    </div>
  );
};
