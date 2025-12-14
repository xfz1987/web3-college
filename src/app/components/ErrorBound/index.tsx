'use client';

import { Component, ErrorInfo, ReactNode } from 'react';
import styled from 'styled-components';
import { Button } from '@mui/material';

const StyledWrapper = styled.div`
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	padding: 20px;
	background-color: var(--color-neutral-5);
`;

const StyledError = styled.div`
	font-size: 64px;
	color: var(--color-funct-3, #cc3d55);
	@media screen and (max-width: 992px) {
		font-size: 48px;
	}
`;

const StyledSubtitle = styled.h1`
	font-size: var(--font-subtitle, 24px);
	font-weight: 500;
	margin: 20px 0;
`;
interface Props {
	children?: ReactNode;
	component?: string;
}

interface State {
	hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
	public state: State = {
		hasError: false,
	};

	public static getDerivedStateFromError(): State {
		return { hasError: true };
	}

	public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
		console.error('Error caught by Error Boundary:', error, errorInfo, this.props.component);
	}

	public render() {
		if (this.state.hasError) {
			return (
				<StyledWrapper>
					<StyledSubtitle>Something went wrong</StyledSubtitle>
					<Button variant="contained" color="error" onClick={() => window.location.reload()}>
						Refresh
					</Button>
				</StyledWrapper>
			);
		}

		return this.props.children;
	}
}
