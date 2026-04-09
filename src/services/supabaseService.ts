import { supabase } from '../lib/supabase';
import { QueueItem, StaffMember, Customer } from '../types';

export const supabaseService = {
  // Queue
  async getQueue(): Promise<QueueItem[]> {
    const { data, error } = await supabase
      .from('queue')
      .select('*')
      .order('created_at', { ascending: true });
    
    if (error) {
      console.error('Error fetching queue:', error);
      return [];
    }
    
    return (data || []).map(item => ({
      id: item.id,
      customerName: item.customer_name,
      plate: item.plate,
      vehicle: item.vehicle,
      service: item.service,
      status: item.status,
      timeInQueue: item.time_in_queue,
      box: item.box,
      startTime: item.start_time,
      assignedStaffId: item.assigned_staff_id
    }));
  },

  async saveQueueItem(item: QueueItem) {
    const { error } = await supabase
      .from('queue')
      .upsert({
        id: item.id,
        customer_name: item.customerName,
        plate: item.plate,
        vehicle: item.vehicle,
        service: item.service,
        status: item.status,
        time_in_queue: item.timeInQueue,
        box: item.box,
        start_time: item.startTime,
        assigned_staff_id: item.assignedStaffId
      });
    
    if (error) console.error('Error saving queue item:', error);
  },

  async deleteQueueItem(id: string) {
    const { error } = await supabase
      .from('queue')
      .delete()
      .eq('id', id);
    
    if (error) console.error('Error deleting queue item:', error);
  },

  // Staff
  async getStaff(): Promise<StaffMember[]> {
    const { data, error } = await supabase
      .from('staff')
      .select('*')
      .order('name', { ascending: true });
    
    if (error) {
      console.error('Error fetching staff:', error);
      return [];
    }
    
    return (data || []).map(item => ({
      id: item.id,
      name: item.name,
      photo: item.photo,
      status: item.status,
      currentServiceId: item.current_service_id,
      completedToday: item.completed_today,
      rating: Number(item.rating),
      startTime: item.start_time,
      role: item.role,
      cpf: item.cpf,
      rg: item.rg,
      pis: item.pis,
      phone: item.phone,
      email: item.email,
      address: item.address,
      birthDate: item.birth_date,
      hireDate: item.hire_date,
      salary: item.salary,
      commission: item.commission,
      bankDetails: item.bank_details,
      emergencyContact: item.emergency_contact,
      authorized: item.authorized
    }));
  },

  async saveStaffMember(member: StaffMember) {
    const { error } = await supabase
      .from('staff')
      .upsert({
        id: member.id,
        name: member.name,
        photo: member.photo,
        status: member.status,
        current_service_id: member.currentServiceId,
        completed_today: member.completedToday,
        rating: member.rating,
        start_time: member.startTime,
        role: member.role,
        cpf: member.cpf,
        rg: member.rg,
        pis: member.pis,
        phone: member.phone,
        email: member.email,
        address: member.address,
        birth_date: member.birthDate,
        hire_date: member.hireDate,
        salary: member.salary,
        commission: member.commission,
        bank_details: member.bankDetails,
        emergency_contact: member.emergencyContact,
        authorized: member.authorized
      });
    
    if (error) console.error('Error saving staff member:', error);
  },

  async deleteStaffMember(id: string) {
    const { error } = await supabase
      .from('staff')
      .delete()
      .eq('id', id);
    
    if (error) console.error('Error deleting staff member:', error);
  },

  // Real-time subscriptions
  subscribeToQueue(onUpdate: () => void) {
    return supabase
      .channel('public:queue')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'queue' }, onUpdate)
      .subscribe();
  },

  subscribeToStaff(onUpdate: () => void) {
    return supabase
      .channel('public:staff')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'staff' }, onUpdate)
      .subscribe();
  },

  async testConnection(): Promise<{ success: boolean; message: string }> {
    try {
      // Try to fetch a single row from the staff table to verify connection and schema
      const { error } = await supabase.from('staff').select('id').limit(1);
      
      if (error) {
        if (error.message.includes('failed to fetch') || error.message.includes('NetworkError')) {
          return { success: false, message: 'Erro de rede. Verifique sua conexão ou a URL do Supabase.' };
        }
        if (error.code === '42P01') {
          return { success: false, message: 'Tabelas não encontradas. Você executou o script SQL no Supabase?' };
        }
        if (error.code === 'PGRST301' || error.message.includes('JWT')) {
          return { success: false, message: 'Chave API (Anon Key) inválida ou expirada.' };
        }
        return { success: false, message: `Erro: ${error.message}` };
      }
      
      return { success: true, message: 'Conectado ao Supabase com sucesso!' };
    } catch (err) {
      return { success: false, message: 'Falha crítica ao inicializar o cliente Supabase.' };
    }
  },

  // Settings
  async getSettings(): Promise<any> {
    const { data, error } = await supabase
      .from('settings')
      .select('config')
      .eq('id', 'global')
      .single();
    
    if (error) {
      if (error.code !== 'PGRST116') { // PGRST116 is "no rows returned"
        console.error('Error fetching settings:', error);
      }
      return null;
    }
    
    return data?.config;
  },

  async saveSettings(config: any) {
    const { error } = await supabase
      .from('settings')
      .upsert({
        id: 'global',
        config,
        updated_at: new Date().toISOString()
      });
    
    if (error) console.error('Error saving settings:', error);
  },

  // Customers
  async getCustomers(): Promise<Customer[]> {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .order('name', { ascending: true });
    
    if (error) {
      console.error('Error fetching customers:', error);
      return [];
    }
    
    return (data || []).map(item => ({
      id: item.id,
      name: item.name,
      phone: item.phone,
      email: item.email,
      plate: item.plate,
      vehicle: item.vehicle,
      points: item.points,
      visitCount: item.visit_count,
      lastVisit: item.last_visit,
      vehicles: item.vehicles
    }));
  },

  async saveCustomer(customer: Customer) {
    const { error } = await supabase
      .from('customers')
      .upsert({
        id: customer.id,
        name: customer.name,
        phone: customer.phone,
        email: customer.email,
        plate: customer.plate,
        vehicle: customer.vehicle,
        points: customer.points,
        visit_count: customer.visitCount,
        last_visit: customer.lastVisit,
        vehicles: customer.vehicles
      });
    
    if (error) console.error('Error saving customer:', error);
  },

  async deleteCustomer(id: string | number) {
    const { error } = await supabase
      .from('customers')
      .delete()
      .eq('id', id);
    
    if (error) console.error('Error deleting customer:', error);
  },

  subscribeToCustomers(onUpdate: () => void) {
    return supabase
      .channel('public:customers')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'customers' }, onUpdate)
      .subscribe();
  }
};
