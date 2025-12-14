'use client';

import { useState } from 'react';
import { api } from '@/trpc/react';
import { Delete as DeleteIcon, Edit as EditIcon, Refresh as RefreshIcon } from '@mui/icons-material';
import {
	Alert,
	Box,
	Button,
	CircularProgress,
	Container,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	IconButton,
	Paper,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	TextField,
	Typography,
} from '@mui/material';

interface User {
	id: number;
	email: string;
	name?: string | null;
	createdAt: string;
}

export default function TestPage() {
	const [openDialog, setOpenDialog] = useState(false);
	const [editingUser, setEditingUser] = useState<User | null>(null);
	const [formData, setFormData] = useState({ email: '', name: '' });

	// tRPC queries and mutations
	const { data: users, isLoading, error, refetch } = api.test.getUsers.useQuery();
	const createUserMutation = api.test.createUser.useMutation();
	const updateUserMutation = api.test.updateUser.useMutation();
	const deleteUserMutation = api.test.deleteUser.useMutation();

	const handleOpenDialog = (user?: User) => {
		if (user) {
			setEditingUser(user);
			setFormData({ email: user.email, name: user.name || '' });
		} else {
			setEditingUser(null);
			setFormData({ email: '', name: '' });
		}
		setOpenDialog(true);
	};

	const handleCloseDialog = () => {
		setOpenDialog(false);
		setEditingUser(null);
		setFormData({ email: '', name: '' });
	};

	const handleSubmit = async () => {
		try {
			if (editingUser) {
				await updateUserMutation.mutateAsync({
					id: editingUser.id,
					email: formData.email,
					name: formData.name || undefined,
				});
			} else {
				await createUserMutation.mutateAsync({
					email: formData.email,
					name: formData.name || undefined,
				});
			}
			handleCloseDialog();
			refetch();
		} catch (err) {
			console.error('Failed to save user:', err);
		}
	};

	const handleDelete = async (id: number) => {
		if (window.confirm('确定要删除这个用户吗？')) {
			try {
				await deleteUserMutation.mutateAsync({ id });
				refetch();
			} catch (err) {
				console.error('Failed to delete user:', err);
			}
		}
	};

	if (isLoading) {
		return (
			<Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
				<CircularProgress />
			</Container>
		);
	}

	return (
		<Container maxWidth="lg" sx={{ py: 4 }}>
			<Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
				<Typography variant="h4" component="h1">
					用户管理
				</Typography>
				<Box sx={{ display: 'flex', gap: 2 }}>
					<Button
						variant="outlined"
						startIcon={<RefreshIcon />}
						onClick={() => refetch()}
					>
						刷新
					</Button>
					<Button
						variant="contained"
						color="primary"
						onClick={() => handleOpenDialog()}
					>
						创建用户
					</Button>
				</Box>
			</Box>

			{error && (
				<Alert severity="error" sx={{ mb: 2 }}>
					错误: {error.message}
				</Alert>
			)}

			<TableContainer component={Paper}>
				<Table>
					<TableHead>
						<TableRow>
							<TableCell>ID</TableCell>
							<TableCell>邮箱</TableCell>
							<TableCell>姓名</TableCell>
							<TableCell>创建时间</TableCell>
							<TableCell align="right">操作</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{users && users.length > 0 ? (
							users.map((user: User) => (
								<TableRow key={user.id}>
									<TableCell>{user.id}</TableCell>
									<TableCell>{user.email}</TableCell>
									<TableCell>{user.name || '-'}</TableCell>
									<TableCell>{new Date(user.createdAt).toLocaleString()}</TableCell>
									<TableCell align="right">
										<IconButton
											size="small"
											color="primary"
											onClick={() => handleOpenDialog(user)}
										>
											<EditIcon />
										</IconButton>
										<IconButton
											size="small"
											color="error"
											onClick={() => handleDelete(user.id)}
										>
											<DeleteIcon />
										</IconButton>
									</TableCell>
								</TableRow>
							))
						) : (
							<TableRow>
								<TableCell colSpan={5} align="center">
									暂无数据
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</TableContainer>

			<Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
				<DialogTitle>{editingUser ? '编辑用户' : '创建用户'}</DialogTitle>
				<DialogContent>
					<Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
						<TextField
							label="邮箱"
							type="email"
							fullWidth
							required
							value={formData.email}
							onChange={(e) => setFormData({ ...formData, email: e.target.value })}
						/>
						<TextField
							label="姓名"
							fullWidth
							value={formData.name}
							onChange={(e) => setFormData({ ...formData, name: e.target.value })}
						/>
					</Box>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleCloseDialog}>取消</Button>
					<Button
						onClick={handleSubmit}
						variant="contained"
						disabled={!formData.email || createUserMutation.isPending || updateUserMutation.isPending}
					>
						{createUserMutation.isPending || updateUserMutation.isPending ? '保存中...' : '保存'}
					</Button>
				</DialogActions>
			</Dialog>
		</Container>
	);
}
