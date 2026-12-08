import type { ReactNode } from 'react'
import {
  AlertCircle, AlertTriangle, BadgeCheck, BarChart3, Bell, BookOpen, Boxes,
  Building2, CheckCircle2, Code2, CreditCard, Database, Eye, Factory, FileCheck,
  FileText, Gavel, Handshake, Layers, Lock, Mail, MapPin, MessageCircle, Package,
  Phone, QrCode, RefreshCw, Scale, Shield, ShieldCheck, Sparkles, Tag, Target,
  Truck, UserCheck, Users, XCircle
} from 'lucide-react'

// ============================================================================
// ICON MAPPING
// ============================================================================
const iconMap: Record<string, ReactNode> = {
  BookOpen: <BookOpen className="w-4 h-4" />,
  FileText: <FileText className="w-4 h-4" />,
  Package: <Package className="w-4 h-4" />,
  UserCheck: <UserCheck className="w-4 h-4" />,
  CheckCircle2: <CheckCircle2 className="w-4 h-4" />,
  Shield: <Shield className="w-4 h-4" />,
  CreditCard: <CreditCard className="w-4 h-4" />,
  AlertTriangle: <AlertTriangle className="w-4 h-4" />,
  Handshake: <Handshake className="w-4 h-4" />,
  XCircle: <XCircle className="w-4 h-4" />,
  Gavel: <Gavel className="w-4 h-4" />,
  Scale: <Scale className="w-4 h-4" />,
  RefreshCw: <RefreshCw className="w-4 h-4" />,
  MessageCircle: <MessageCircle className="w-4 h-4" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4" />,
  Lock: <Lock className="w-4 h-4" />,
  Code2: <Code2 className="w-4 h-4" />,
  Building2: <Building2 className="w-4 h-4" />,
  Mail: <Mail className="w-4 h-4" />,
  Phone: <Phone className="w-4 h-4" />,
  MapPin: <MapPin className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  FileCheck: <FileCheck className="w-4 h-4" />,
  BadgeCheck: <BadgeCheck className="w-4 h-4" />,
  AlertCircle: <AlertCircle className="w-4 h-4" />,
  Eye: <Eye className="w-4 h-4" />,
  BarChart3: <BarChart3 className="w-4 h-4" />,
  Bell: <Bell className="w-4 h-4" />,
  Truck: <Truck className="w-4 h-4" />,
  Factory: <Factory className="w-4 h-4" />,
  Boxes: <Boxes className="w-4 h-4" />,
  Target: <Target className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
  QrCode: <QrCode className="w-4 h-4" />,
  Tag: <Tag className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
  Users: <Users className="w-4 h-4" />
}

export default iconMap
