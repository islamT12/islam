import { useState, useEffect, FormEvent } from 'react';
import { Plus, Edit2, Trash2, Save, X, Image } from 'lucide-react';
import { supabase, Room, RoomImage, RoomService } from '../../lib/supabase';

interface RoomWithDetails extends Room {
  images: RoomImage[];
  services: RoomService[];
}

export default function RoomsManager() {
  const [rooms, setRooms] = useState<RoomWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingRoom, setEditingRoom] = useState<RoomWithDetails | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price_dzd: '',
    max_guests: '2',
    size_sqm: '',
    bed_type: '',
    room_number: '',
    is_available: true,
    images: [''],
    services: [''],
  });

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      const { data: roomsData, error: roomsError } = await supabase
        .from('rooms')
        .select('*')
        .order('created_at', { ascending: false });

      if (roomsError) throw roomsError;

      const roomsWithDetails = await Promise.all(
        (roomsData || []).map(async (room) => {
          const { data: images } = await supabase
            .from('room_images')
            .select('*')
            .eq('room_id', room.id)
            .order('display_order', { ascending: true });

          const { data: services } = await supabase
            .from('room_services')
            .select('*')
            .eq('room_id', room.id);

          return {
            ...room,
            images: images || [],
            services: services || [],
          };
        })
      );

      setRooms(roomsWithDetails);
    } catch (error) {
      console.error('Error loading rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      let roomId = editingRoom?.id;

      const roomData = {
        name: formData.name,
        description: formData.description,
        price_dzd: parseFloat(formData.price_dzd),
        max_guests: parseInt(formData.max_guests),
        size_sqm: formData.size_sqm ? parseFloat(formData.size_sqm) : null,
        bed_type: formData.bed_type,
        room_number: formData.room_number,
        is_available: formData.is_available,
        updated_at: new Date().toISOString(),
      };

      if (editingRoom) {
        const { error } = await supabase
          .from('rooms')
          .update(roomData)
          .eq('id', editingRoom.id);

        if (error) throw error;

        await supabase.from('room_images').delete().eq('room_id', editingRoom.id);
        await supabase.from('room_services').delete().eq('room_id', editingRoom.id);
      } else {
        const { data: newRoom, error } = await supabase
          .from('rooms')
          .insert(roomData)
          .select()
          .single();

        if (error) throw error;
        roomId = newRoom.id;
      }

      const validImages = formData.images.filter((img) => img.trim() !== '');
      if (validImages.length > 0 && roomId) {
        await supabase.from('room_images').insert(
          validImages.map((img, index) => ({
            room_id: roomId,
            image_url: img,
            display_order: index,
          }))
        );
      }

      const validServices = formData.services.filter((svc) => svc.trim() !== '');
      if (validServices.length > 0 && roomId) {
        await supabase.from('room_services').insert(
          validServices.map((svc) => ({
            room_id: roomId,
            service_name: svc,
          }))
        );
      }

      resetForm();
      loadRooms();
    } catch (error) {
      console.error('Error saving room:', error);
    }
  };

  const handleEdit = (room: RoomWithDetails) => {
    setEditingRoom(room);
    setFormData({
      name: room.name,
      description: room.description || '',
      price_dzd: room.price_dzd.toString(),
      max_guests: room.max_guests.toString(),
      size_sqm: room.size_sqm?.toString() || '',
      bed_type: room.bed_type || '',
      room_number: room.room_number || '',
      is_available: room.is_available,
      images: room.images.length > 0 ? room.images.map((img) => img.image_url) : [''],
      services: room.services.length > 0 ? room.services.map((svc) => svc.service_name) : [''],
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this room?')) return;

    try {
      const { error } = await supabase.from('rooms').delete().eq('id', id);

      if (error) throw error;
      loadRooms();
    } catch (error) {
      console.error('Error deleting room:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price_dzd: '',
      max_guests: '2',
      size_sqm: '',
      bed_type: '',
      room_number: '',
      is_available: true,
      images: [''],
      services: [''],
    });
    setEditingRoom(null);
    setShowForm(false);
  };

  const addImageField = () => {
    setFormData({ ...formData, images: [...formData.images, ''] });
  };

  const removeImageField = (index: number) => {
    setFormData({ ...formData, images: formData.images.filter((_, i) => i !== index) });
  };

  const updateImageField = (index: number, value: string) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData({ ...formData, images: newImages });
  };

  const addServiceField = () => {
    setFormData({ ...formData, services: [...formData.services, ''] });
  };

  const removeServiceField = (index: number) => {
    setFormData({ ...formData, services: formData.services.filter((_, i) => i !== index) });
  };

  const updateServiceField = (index: number, value: string) => {
    const newServices = [...formData.services];
    newServices[index] = value;
    setFormData({ ...formData, services: newServices });
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="max-w-6xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Rooms Management</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Room</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6 max-h-[80vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">
              {editingRoom ? 'Edit Room' : 'Add New Room'}
            </h3>
            <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Room Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Room Number
                </label>
                <input
                  type="text"
                  value={formData.room_number}
                  onChange={(e) => setFormData({ ...formData, room_number: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price (DZD)
                </label>
                <input
                  type="number"
                  value={formData.price_dzd}
                  onChange={(e) => setFormData({ ...formData, price_dzd: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  min="0"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Guests
                </label>
                <input
                  type="number"
                  value={formData.max_guests}
                  onChange={(e) => setFormData({ ...formData, max_guests: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                  min="1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Size (m²)
                </label>
                <input
                  type="number"
                  value={formData.size_sqm}
                  onChange={(e) => setFormData({ ...formData, size_sqm: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bed Type
                </label>
                <input
                  type="text"
                  value={formData.bed_type}
                  onChange={(e) => setFormData({ ...formData, bed_type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., King, Queen, Twin"
                />
              </div>

              <div>
                <label className="flex items-center space-x-2 pt-8">
                  <input
                    type="checkbox"
                    checked={formData.is_available}
                    onChange={(e) => setFormData({ ...formData, is_available: e.target.checked })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Room Available</span>
                </label>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Room Images (URLs)
                </label>
                <button
                  type="button"
                  onClick={addImageField}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  + Add Image
                </button>
              </div>
              <div className="space-y-2">
                {formData.images.map((image, index) => (
                  <div key={index} className="flex space-x-2">
                    <input
                      type="url"
                      value={image}
                      onChange={(e) => updateImageField(index, e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="https://example.com/image.jpg"
                    />
                    {formData.images.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeImageField(index)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Room Services/Amenities
                </label>
                <button
                  type="button"
                  onClick={addServiceField}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  + Add Service
                </button>
              </div>
              <div className="space-y-2">
                {formData.services.map((service, index) => (
                  <div key={index} className="flex space-x-2">
                    <input
                      type="text"
                      value={service}
                      onChange={(e) => updateServiceField(index, e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., WiFi, TV, Mini-bar"
                    />
                    {formData.services.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeServiceField(index)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{editingRoom ? 'Update' : 'Add'} Room</span>
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <div key={room.id} className="bg-white rounded-lg shadow overflow-hidden">
            {room.images[0] && (
              <img
                src={room.images[0].image_url}
                alt={room.name}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-gray-900">{room.name}</h3>
                  <p className="text-sm text-gray-600">{room.room_number}</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(room)}
                    className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(room.id)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-2xl font-bold text-blue-600 mb-2">
                {room.price_dzd.toLocaleString()} DZD
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{room.max_guests} guests</span>
                <span>{room.is_available ? 'Available' : 'Not Available'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
