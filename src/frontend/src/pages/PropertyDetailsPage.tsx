import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useWaveData } from '../store/WaveDataContext';
import PropertyForm from '../components/property/PropertyForm';
import PropertyList from '../components/property/PropertyList';
import PendingCollateralSection from '../components/property/PendingCollateralSection';
import { Property } from '../store/types';

export default function PropertyDetailsPage() {
  const { data } = useWaveData();
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Property Details</h1>
        <p className="text-muted-foreground">Manage property records and collateral</p>
      </div>

      <PendingCollateralSection loans={data.loans} />

      <Card>
        <CardHeader>
          <CardTitle>{editingProperty ? 'Edit Property' : 'Add New Property'}</CardTitle>
          <CardDescription>Enter property details</CardDescription>
        </CardHeader>
        <CardContent>
          <PropertyForm
            property={editingProperty}
            onSuccess={() => setEditingProperty(null)}
            onCancel={() => setEditingProperty(null)}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Property Records</CardTitle>
          <CardDescription>All tracked properties</CardDescription>
        </CardHeader>
        <CardContent>
          <PropertyList properties={data.properties} onEdit={setEditingProperty} />
        </CardContent>
      </Card>
    </div>
  );
}
