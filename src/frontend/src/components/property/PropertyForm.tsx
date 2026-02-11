import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useWaveData } from '../../store/WaveDataContext';
import { Property } from '../../store/types';
import { toast } from 'sonner';

interface PropertyFormProps {
  property?: Property | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function PropertyForm({ property, onSuccess, onCancel }: PropertyFormProps) {
  const { addProperty, updateProperty } = useWaveData();
  
  const [formData, setFormData] = useState({
    details: '',
    address: '',
    purchasePrice: '',
    dateOfAcquisition: '',
  });

  useEffect(() => {
    if (property) {
      setFormData({
        details: property.details,
        address: property.address,
        purchasePrice: property.purchasePrice.toString(),
        dateOfAcquisition: property.dateOfAcquisition,
      });
    }
  }, [property]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.details || !formData.address || !formData.purchasePrice || !formData.dateOfAcquisition) {
      toast.error('Please fill in all required fields');
      return;
    }

    const purchasePrice = parseFloat(formData.purchasePrice);

    if (isNaN(purchasePrice) || purchasePrice <= 0) {
      toast.error('Purchase price must be a positive number');
      return;
    }

    const propertyData = {
      details: formData.details,
      address: formData.address,
      purchasePrice,
      dateOfAcquisition: formData.dateOfAcquisition,
    };

    if (property) {
      updateProperty(property.id, propertyData);
      toast.success('Property updated successfully');
    } else {
      addProperty(propertyData);
      toast.success('Property added successfully');
    }

    setFormData({
      details: '',
      address: '',
      purchasePrice: '',
      dateOfAcquisition: '',
    });

    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="details">Property Details *</Label>
        <Textarea
          id="details"
          value={formData.details}
          onChange={(e) => setFormData({ ...formData, details: e.target.value })}
          placeholder="Describe the property"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address *</Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          placeholder="Enter property address"
          rows={2}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="purchasePrice">Purchase Price (₹) *</Label>
          <Input
            id="purchasePrice"
            type="number"
            step="0.01"
            value={formData.purchasePrice}
            onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
            placeholder="0.00"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="dateOfAcquisition">Date of Acquisition *</Label>
          <Input
            id="dateOfAcquisition"
            type="date"
            value={formData.dateOfAcquisition}
            onChange={(e) => setFormData({ ...formData, dateOfAcquisition: e.target.value })}
          />
        </div>
      </div>

      <div className="flex gap-2">
        <Button type="submit">{property ? 'Update Property' : 'Add Property'}</Button>
        {property && onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
